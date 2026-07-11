export const inventory = [
  { id: 1, name: 'Eggs', qty: '12 pcs', emoji: '🥚' },
  { id: 2, name: 'Spinach', qty: '200g', emoji: '🥬' },
  { id: 3, name: 'Tomatoes', qty: '4 units', emoji: '🍅' },
  { id: 4, name: 'Peppers', qty: '2 units', emoji: '🫑' },
  { id: 5, name: 'Carrots', qty: '1 bunch', emoji: '🥕' },
  { id: 6, name: 'Milk', qty: '1L', emoji: '🥛' },
]

export const recipes = [
  {
    id: 1,
    title: 'Avocado & Feta Toast',
    time: '8 min',
    tags: ['Dairy Free', 'Easy'],
    uses: '+3',
    image:
      'https://images.unsplash.com/photo-1541519227354-08fa5d50c44d?auto=format&fit=crop&w=800&q=70',
    fallback: 'linear-gradient(135deg, #a3c585, #5c8a4e)',
  },
  {
    id: 2,
    title: 'Quick Pesto Penne',
    time: '10 min',
    tags: ['Vegetarian'],
    uses: 'Uses 5 fridge items',
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=70',
    fallback: 'linear-gradient(135deg, #d9c86a, #8a9a3e)',
  },
  {
    id: 3,
    title: 'Classic Greek Salad',
    time: '5 min',
    tags: ['Low Carb'],
    uses: 'Uses 4 fridge items',
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=800&q=70',
    fallback: 'linear-gradient(135deg, #e8a87c, #c96a2a)',
  },
  {
    id: 4,
    title: 'Green Power Smoothie',
    time: '5 min',
    tags: ['High Fiber'],
    uses: 'Uses 3 fridge items',
    image:
      'https://images.unsplash.com/photo-1610970881699-44a5587cabec?auto=format&fit=crop&w=800&q=70',
    fallback: 'linear-gradient(135deg, #9fd08a, #3f6f4f)',
  },
]

export const heroImage =
  'https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?auto=format&fit=crop&w=1400&q=70'

export const scanImage =
  'https://images.unsplash.com/photo-1606859191214-25806e8e2423?auto=format&fit=crop&w=900&h=1400&q=75'

export const scanBoxes = [
  { id: 1, label: 'Milk', left: '10%', top: '9%', width: '22%', height: '26%' },
  { id: 2, label: 'Spinach', left: '60%', top: '26%', width: '24%', height: '17%' },
  { id: 3, label: 'Eggs', left: '28%', top: '52%', width: '28%', height: '14%' },
  { id: 4, label: 'Tomatoes', left: '64%', top: '62%', width: '18%', height: '13%' },
]

export const tenMinRecipes = [
  {
    id: 1,
    title: 'Spinach & Tomato Omelet',
    time: '10 min',
    matched: '4/5',
    tags: ['Dairy', 'Low Carb'],
    freshness: 85,
    freshColor: '#3f8f4f',
    veg: false,
    image:
      'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=700&q=70',
  },
  {
    id: 2,
    title: 'Creamy Garlic Pasta',
    time: '12 min',
    matched: '5/5',
    tags: ['Grains', 'Comfort'],
    freshness: 60,
    freshColor: '#d98a2b',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?auto=format&fit=crop&w=700&q=70',
  },
  {
    id: 3,
    title: 'Harvest Spinach Salad',
    time: '8 min',
    matched: '3/3',
    tags: ['Produce', 'Raw'],
    freshness: 95,
    freshColor: '#3f8f4f',
    veg: true,
    image:
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&w=700&q=70',
  },
  {
    id: 4,
    title: 'Poached Egg & Avocado',
    time: '10 min',
    matched: '4/5',
    tags: ['Healthy', 'Quick'],
    freshness: 78,
    freshColor: '#3f8f4f',
    veg: false,
    image:
      'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=700&q=70',
  },
]

const prepImg =
  'https://images.unsplash.com/photo-1466637574441-749b8f19452f?auto=format&fit=crop&w=900&q=70'
const stoveImg =
  'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=900&q=70'
const plateImg =
  'https://images.unsplash.com/photo-1595587870672-c79b47875c6a?auto=format&fit=crop&w=900&q=70'

export const cookSteps = [
  {
    title: 'Prep Your Ingredients',
    body: 'Slice the zucchini into thin rounds and mince the garlic. Grate the parmesan and set everything within arm’s reach of the stove — this dish moves fast once the heat is on.',
    tip: 'A sharp knife and even slices mean the zucchini cooks uniformly. Aim for coins about 3mm thick.',
    note: 'Mise en place is half the recipe. Take your time here!',
    phase: 'Prepping Ingredients',
    minutes: 4,
    image: prepImg,
  },
  {
    title: 'Boil the Pasta Water',
    body: 'Fill a large pot with water, salt it generously, and bring it to a rolling boil over high heat. Cover with a lid to speed things up.',
    tip: 'The water should taste like the sea — that’s your only chance to season the pasta itself.',
    note: 'Big bubbles breaking the surface? You’re ready for the pasta.',
    phase: 'Heating Water',
    minutes: 6,
    image: stoveImg,
  },
  {
    title: 'Sauté Zucchini & Garlic',
    body: 'Add the sliced zucchini and minced garlic to the skillet. Season with a generous pinch of sea salt and freshly cracked black pepper. Cook for about 5-7 minutes, stirring occasionally, until the zucchini starts to soften and turn golden at the edges.',
    tip: 'Don’t overcrowd the pan! If your skillet is small, sauté the zucchini in two batches to ensure they brown nicely instead of steaming.',
    note: 'Smell that? The garlic should be fragrant and golden, but not brown!',
    phase: 'Sautéing Garlic',
    minutes: 6,
    image: prepImg,
  },
  {
    title: 'Cook the Pasta',
    body: 'Drop the pasta into the boiling water and cook until just shy of al dente — about one minute less than the package says. Reserve a cup of the starchy pasta water before draining.',
    tip: 'That reserved pasta water is liquid gold — its starch binds the sauce to the noodles.',
    note: 'Set a timer! Overcooked pasta can’t be rescued.',
    phase: 'Cooking Pasta',
    minutes: 8,
    image: stoveImg,
  },
  {
    title: 'Combine & Toss',
    body: 'Transfer the drained pasta straight into the skillet with the zucchini. Add a splash of the reserved pasta water and toss everything over medium heat until glossy.',
    tip: 'Keep the pan moving — the sauce should cling to every strand, not pool at the bottom.',
    note: 'The starchy water will emulsify into a silky, light sauce.',
    phase: 'Combining',
    minutes: 3,
    image: stoveImg,
  },
  {
    title: 'Add Cheese & Season',
    body: 'Off the heat, shower in the grated parmesan and a drizzle of good olive oil. Toss again, then taste and adjust with salt, pepper, and chili flakes if you like heat.',
    tip: 'Always add cheese off the heat — direct heat makes it clump instead of melt.',
    note: 'Taste as you go — seasoning is personal.',
    phase: 'Seasoning',
    minutes: 2,
    image: plateImg,
  },
  {
    title: 'Rest & Plate',
    body: 'Let the pasta sit for one minute so the sauce settles, then twirl into warm bowls with a pair of tongs, stacking it high in the center.',
    tip: 'Warm bowls keep the pasta at its best — 30 seconds in the microwave does the trick.',
    note: 'A brief rest lets the flavors come together.',
    phase: 'Plating',
    minutes: 2,
    image: plateImg,
  },
  {
    title: 'Garnish & Serve',
    body: 'Finish with torn basil leaves, a final grating of parmesan, and a crack of black pepper. Serve immediately while everything is hot and glossy.',
    tip: 'A little lemon zest right at the end brightens the whole dish.',
    note: 'Beautiful! Snap a photo before it disappears.',
    phase: 'Finishing',
    minutes: 1,
    image: plateImg,
  },
]

export const quickStats = [
  { label: 'Time Saved Today', value: '45 mins' },
  { label: 'Matched Ingredients', value: '18 items' },
  { label: 'Recipe Streak', value: '6 days' },
]

export const detectedItems = [
  { id: 1, name: 'Whole Milk', tag: 'Dairy', emoji: '🥛', level: 85, color: '#3f8f4f', value: '85%' },
  { id: 2, name: 'Eggs', tag: 'Protein', emoji: '🥚', level: 55, color: '#d98a2b', value: '8 units' },
  { id: 3, name: 'Baby Spinach', tag: 'Produce', emoji: '🥬', level: 22, color: '#c94b3a', value: 'Low' },
  { id: 4, name: 'Tomatoes', tag: 'Produce', emoji: '🍅', level: 62, color: '#d98a2b', value: 'Fair' },
]
