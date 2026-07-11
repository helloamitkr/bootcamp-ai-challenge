const SETTINGS_KEY = 'fridgesnap_settings'

export const GEMINI_MODELS = [
  { id: 'gemini-2.5-flash', label: 'Gemini 2.5 Flash (fast, recommended)' },
  { id: 'gemini-2.5-pro', label: 'Gemini 2.5 Pro (highest quality)' },
  { id: 'gemini-2.5-flash-lite', label: 'Gemini 2.5 Flash-Lite (cheapest)' },
  { id: 'gemini-3-pro-preview', label: 'Gemini 3 Pro (preview)' },
]

export function getSettings() {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY)
    const saved = raw ? JSON.parse(raw) : {}
    return { apiKey: '', model: GEMINI_MODELS[0].id, ...saved }
  } catch {
    return { apiKey: '', model: GEMINI_MODELS[0].id }
  }
}

export function saveSettings(settings) {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings))
}

const SCAN_PROMPT = `You are FridgeSnap, an AI fridge-scanning assistant.
Analyze this photo of food (typically the inside of a fridge or a shelf of groceries).

Return ONLY a JSON object with this exact shape:
{
  "items": [
    {
      "name": "Whole Milk",
      "category": "Dairy",
      "quantity": "1L",
      "emoji": "🥛",
      "freshness": 85,
      "freshnessLabel": "85%",
      "box": { "x": 10, "y": 12, "width": 20, "height": 25 }
    }
  ],
  "fridgeQuality": "Optimal",
  "summary": "one short sentence about the overall contents"
}

Rules:
- Detect up to 8 clearly visible food items.
- "category" is one of: Dairy, Produce, Protein, Grains, Beverage, Condiment, Other.
- "quantity" is a short human estimate like "2 units", "200g", "1 bunch".
- "emoji" is a single food emoji best matching the item.
- "freshness" is your 0-100 estimate of how fresh the item looks; "freshnessLabel" is a short display value like "85%", "Low", or "Fair".
- "box" is the item's bounding box in PERCENTAGES of image width/height (x,y = top-left corner).
- If the image contains no food at all, return {"items": [], "fridgeQuality": "Unknown", "summary": "No food detected in this image."}`

export async function analyzeFridgeImage(dataUrl) {
  const { apiKey, model } = getSettings()
  if (!apiKey) {
    throw new Error('No API key configured. Add your Gemini API key in Settings.')
  }

  const [prefix, base64] = dataUrl.split(',')
  const mimeType = prefix.match(/data:(.*?);/)?.[1] || 'image/jpeg'

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-goog-api-key': apiKey,
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { inline_data: { mime_type: mimeType, data: base64 } },
              { text: SCAN_PROMPT },
            ],
          },
        ],
        generationConfig: {
          responseMimeType: 'application/json',
          temperature: 0.2,
        },
      }),
    },
  )

  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error?.message || `Gemini API error (${response.status})`)
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) {
    throw new Error('Gemini returned an empty response. Try another photo.')
  }

  let parsed
  try {
    parsed = JSON.parse(text)
  } catch {
    throw new Error('Could not parse the model response as JSON.')
  }

  const items = (parsed.items || []).map((item, i) => ({
    id: i + 1,
    name: item.name || 'Unknown item',
    tag: item.category || 'Other',
    emoji: item.emoji || '🍽️',
    level: Math.max(0, Math.min(100, Number(item.freshness) || 0)),
    value: item.freshnessLabel || `${item.freshness ?? '?'}%`,
    color: freshnessColor(Number(item.freshness) || 0),
    box: normalizeBox(item.box),
  }))

  return {
    items,
    quality: parsed.fridgeQuality || 'Unknown',
    summary: parsed.summary || '',
  }
}

function freshnessColor(freshness) {
  if (freshness >= 70) return '#3f8f4f'
  if (freshness >= 40) return '#d98a2b'
  return '#c94b3a'
}

function normalizeBox(box) {
  if (!box || typeof box !== 'object') return null
  const clamp = (v) => Math.max(0, Math.min(100, Number(v) || 0))
  return {
    left: `${clamp(box.x)}%`,
    top: `${clamp(box.y)}%`,
    width: `${Math.max(2, clamp(box.width))}%`,
    height: `${Math.max(2, clamp(box.height))}%`,
  }
}

export async function testConnection() {
  const { apiKey, model } = getSettings()
  if (!apiKey) throw new Error('Enter an API key first.')
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${model}`,
    { headers: { 'x-goog-api-key': apiKey } },
  )
  const data = await response.json()
  if (!response.ok) {
    throw new Error(data?.error?.message || `Request failed (${response.status})`)
  }
  return data.displayName || model
}
