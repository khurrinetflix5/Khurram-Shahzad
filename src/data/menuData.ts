import type { DealItem, MenuCategory, MenuItem } from '../types/menu';

export const RESTAURANT_INFO = {
  name: 'MIDTOWN',
  type: 'Fast Food Restaurant & Bakeshop',
  headline: 'Serving Fresh Taste Daily',
  tagline: 'Great Food. Great Taste. Great Moments.',
  phoneDisplay: '0318-9696124',
  phoneHref: 'tel:+923189696124',
  whatsappNumber: '923189696124',
  whatsappUrl: 'https://wa.me/923189696124',
  address: 'Butt Plaza, Qasim Market, Pindi Road, Kallar Syedan.',
  mapsQueryUrl:
    'https://www.google.com/maps/search/?api=1&query=Butt+Plaza+Qasim+Market+Pindi+Road+Kallar+Syedan',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=Butt+Plaza,+Qasim+Market,+Pindi+Road,+Kallar+Syedan&t=&z=15&ie=UTF8&iwloc=&output=embed',
  hours: '10:00 AM – 02:00 AM',
  services: ['Dine In', 'Take Away', 'Free Home Delivery'] as const,
};

export const IMAGES = {
  heroFeast: '/src/assets/images/hero_midtown_feast_1797419499308.jpg',
  pizza: '/src/assets/images/pizza_crown_crust_1797419499370.jpg',
  burger: '/src/assets/images/burger_zinger_grill_1797419499804.jpg',
  snacks: '/src/assets/images/snacks_alfredo_wraps_1797419499753.jpg',
  bakeshop: '/src/assets/images/bakeshop_brownies_cupcakes_1797419503037.jpg',
  desserts: '/src/assets/images/desserts_tres_leches_sundae_1797419503863.jpg',
};

export const MENU_CATEGORIES: MenuCategory[] = [
  { id: 'pizza-grill', label: 'Pizza & Grill', subtitle: 'Signature crust & baked pizzas' },
  { id: 'burgers', label: 'Burgers', subtitle: 'Crispy zinger, grilled & beef burgers' },
  { id: 'pasta', label: 'Pasta', subtitle: 'Creamy baked Alfredo pasta' },
  { id: 'wings-snacks', label: 'Wings & Snacks', subtitle: 'Hot wings & crispy bites' },
  { id: 'fries-sides', label: 'Fries & Sides', subtitle: 'Plain & loaded golden fries' },
  { id: 'rolls-wraps', label: 'Mexican Rolls & Wraps', subtitle: 'Toasted rolls & wraps' },
  { id: 'brownies', label: 'Brownies', subtitle: 'Rs. 250 each · Fresh bakeshop brownies' },
  { id: 'sundaes', label: 'Sundaes', subtitle: 'Rs. 390 each · Indulgent sundae cups' },
  { id: 'cupcakes', label: 'Cupcakes', subtitle: 'Rs. 220 each · Frosted bakeshop cupcakes' },
  { id: 'cookies', label: 'Cookies', subtitle: 'Rs. 250 each · Specialty baked cookies' },
  { id: 'desserts', label: 'Desserts', subtitle: 'Tres leches, tiramisu, lava & creme brulee' },
];

export const SPECIAL_DEALS: DealItem[] = [
  {
    id: 'deal-1',
    name: 'DEAL 1',
    price: 3099,
    includes: [
      '2 Medium Pizzas',
      '2 Zinger Burgers',
      '2 Pcs Mexican Roll',
      'Fries + Drink 1.5L',
    ],
    image: IMAGES.heroFeast,
  },
  {
    id: 'deal-2',
    name: 'DEAL 2',
    price: 1999,
    includes: [
      '4 Zinger Burgers',
      '1 Large Plain Fries',
      'Drink 1.5L',
    ],
    image: IMAGES.burger,
  },
  {
    id: 'deal-3',
    name: 'DEAL 3',
    price: 1199,
    includes: [
      '2 Zinger Burgers',
      '2 Pcs Mexican Roll',
      'Fries + 2 Regular Drinks',
    ],
    image: IMAGES.snacks,
  },
  {
    id: 'deal-4',
    name: 'DEAL 4',
    price: 3499,
    includes: [
      '2 Large Pizzas',
      '4 Pcs Mexican Roll',
      'Fries + Drink 1.5L',
    ],
    image: IMAGES.pizza,
  },
  {
    id: 'party-deal',
    name: 'PARTY DEAL',
    price: 7200,
    includes: [
      '3 Large Pizzas',
      '8 Pcs Mexican Roll',
      '2 Large Fries',
      '2 Drinks 1.5L',
    ],
    image: IMAGES.heroFeast,
  },
  {
    id: 'pizza-wow-double',
    name: 'PIZZA WOW DOUBLE',
    price: null,
    includes: [
      '2 Pizzas in your choice of Small, Medium, or Large',
    ],
    variants: [
      { id: '2-small', label: '2 Small', price: 999 },
      { id: '2-medium', label: '2 Medium', price: 1999 },
      { id: '2-large', label: '2 Large', price: 2800 },
    ],
    image: IMAGES.pizza,
  },
];

const PIZZA_SIZE_VARIANTS = [
  { id: 'small', label: 'Small', price: null },
  { id: 'medium', label: 'Medium', price: null },
  { id: 'large', label: 'Large', price: null },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. Pizza & Grill
  {
    id: 'crown-crust-pizza',
    category: 'pizza-grill',
    name: 'Crown Crust Pizza',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'kabab-crust-pizza',
    category: 'pizza-grill',
    name: 'Kabab Crust Pizza',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'mid-special-texican',
    category: 'pizza-grill',
    name: 'Mid Special Texican',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'chicken-tikka',
    category: 'pizza-grill',
    name: 'Chicken Tikka',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'chicken-fajita',
    category: 'pizza-grill',
    name: 'Chicken Fajita',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'chicken-supreme',
    category: 'pizza-grill',
    name: 'Chicken Supreme',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'margherita',
    category: 'pizza-grill',
    name: 'Margherita',
    price: null,
    variants: PIZZA_SIZE_VARIANTS,
    priceNote: 'Small, Medium & Large prices confirmed via WhatsApp',
    image: IMAGES.pizza,
  },
  {
    id: 'xl-kabab-crust-pizza',
    category: 'pizza-grill',
    name: 'Extra Large Kabab Crust Pizza',
    price: 2499,
    variants: [{ id: 'extra-large', label: 'Extra Large', price: 2499 }],
    image: IMAGES.pizza,
  },

  // 2. Burgers
  {
    id: 'zinger-burger',
    category: 'burgers',
    name: 'Zinger Burger',
    price: 399,
    image: IMAGES.burger,
  },
  {
    id: 'grill-burger',
    category: 'burgers',
    name: 'Grill Burger',
    price: 499,
    image: IMAGES.burger,
  },
  {
    id: 'beef-burger',
    category: 'burgers',
    name: 'Beef Burger',
    price: null,
    variants: [
      { id: 'option-499', label: 'Rs. 499', price: 499 },
      { id: 'option-599', label: 'Rs. 599', price: 599 },
    ],
    priceNote: 'Available in Rs. 499 and Rs. 599 options',
    image: IMAGES.burger,
  },
  {
    id: 'special-chipotle-sauce-burger',
    category: 'burgers',
    name: 'Special Chipotle Sauce Burger',
    price: 599,
    image: IMAGES.burger,
  },
  {
    id: 'special-grill-burger',
    category: 'burgers',
    name: 'Special Grill Burger',
    price: 699,
    image: IMAGES.burger,
  },

  // 3. Pasta
  {
    id: 'chessy-alfredo-pasta',
    category: 'pasta',
    name: 'Chessy Alfredo Pasta',
    price: null,
    variants: [
      { id: 'small', label: 'Small', price: 399 },
      { id: 'large', label: 'Large', price: 699 },
    ],
    image: IMAGES.snacks,
  },

  // 4. Wings & Snacks
  {
    id: '8-pcs-wings',
    category: 'wings-snacks',
    name: '8 Pcs Wings',
    price: 599,
    image: IMAGES.snacks,
  },
  {
    id: '6-pcs-nuggets-fries',
    category: 'wings-snacks',
    name: '6 Pcs Nuggets + Fries',
    price: 399,
    image: IMAGES.snacks,
  },

  // 5. Fries & Sides
  {
    id: 'plain-fries',
    category: 'fries-sides',
    name: 'Plain Fries',
    price: null,
    variants: [
      { id: 'small', label: 'Small', price: 200 },
      { id: 'large', label: 'Large', price: 350 },
    ],
    image: IMAGES.snacks,
  },
  {
    id: 'loaded-fries',
    category: 'fries-sides',
    name: 'Loaded Fries',
    price: null,
    variants: [
      { id: 'small', label: 'Small', price: 299 },
      { id: 'large', label: 'Large', price: 499 },
    ],
    image: IMAGES.snacks,
  },

  // 6. Mexican Rolls & Wraps
  {
    id: 'mid-special-mexican-roll',
    category: 'rolls-wraps',
    name: 'Mid Special Mexican Roll',
    price: 499,
    image: IMAGES.snacks,
  },
  {
    id: 'arabic-wrap',
    category: 'rolls-wraps',
    name: 'Arabic Wrap',
    price: 499,
    image: IMAGES.snacks,
  },

  // 7. Brownies - Rs. 250 each
  {
    id: 'belgian-chocolate-brownie',
    category: 'brownies',
    name: 'Belgian Chocolate Brownie',
    price: 250,
    image: IMAGES.bakeshop,
  },
  {
    id: 'cadbury-brownie',
    category: 'brownies',
    name: 'Cadbury Brownie',
    price: 250,
    image: IMAGES.bakeshop,
  },
  {
    id: 'hersheys-fudge-brownie',
    category: 'brownies',
    name: "Hershey's Fudge Brownie",
    price: 250,
    image: IMAGES.bakeshop,
  },
  {
    id: 'nutella-brownie',
    category: 'brownies',
    name: 'Nutella Brownie',
    price: 250,
    image: IMAGES.bakeshop,
  },
  {
    id: 'swiss-walnut-brownie',
    category: 'brownies',
    name: 'Swiss Walnut Brownie',
    price: 250,
    image: IMAGES.bakeshop,
  },

  // 8. Sundaes - Rs. 390 each
  {
    id: 'lava-sundae',
    category: 'sundaes',
    name: 'Lava Sundae',
    price: 390,
    image: IMAGES.desserts,
  },
  {
    id: 'three-milk-sundae',
    category: 'sundaes',
    name: 'Three Milk Sundae',
    price: 390,
    image: IMAGES.desserts,
  },
  {
    id: 'nutella-sundae',
    category: 'sundaes',
    name: 'Nutella Sundae',
    price: 390,
    image: IMAGES.desserts,
  },
  {
    id: 'lotus-three-milk-sundae',
    category: 'sundaes',
    name: 'Lotus Three Milk Sundae',
    price: 390,
    image: IMAGES.desserts,
  },

  // 9. Cupcakes - Rs. 220 each
  {
    id: 'red-velvet-cupcake',
    category: 'cupcakes',
    name: 'Red Velvet Cupcake',
    price: 220,
    image: IMAGES.bakeshop,
  },
  {
    id: 'nutella-cupcake',
    category: 'cupcakes',
    name: 'Nutella Cupcake',
    price: 220,
    image: IMAGES.bakeshop,
  },
  {
    id: 'caramel-cupcake',
    category: 'cupcakes',
    name: 'Caramel Cupcake',
    price: 220,
    image: IMAGES.bakeshop,
  },
  {
    id: 'ferrero-cupcake',
    category: 'cupcakes',
    name: 'Ferrero Cupcake',
    price: 220,
    image: IMAGES.bakeshop,
  },
  {
    id: 'milk-chocolate-cupcake',
    category: 'cupcakes',
    name: 'Milk Chocolate Cupcake',
    price: 220,
    image: IMAGES.bakeshop,
  },

  // 10. Cookies - Rs. 250 each
  {
    id: 'dairy-milk-cookie',
    category: 'cookies',
    name: 'Dairy Milk Cookie',
    price: 250,
    image: IMAGES.bakeshop,
  },
  {
    id: 'dubai-kunafa-cookie',
    category: 'cookies',
    name: 'Dubai Kunafa Cookie',
    price: 250,
    image: IMAGES.bakeshop,
  },

  // 11. Desserts
  {
    id: 'lotus-tres-leaches-dessert',
    category: 'desserts',
    name: 'Lotus Tres Leaches Dessert',
    price: 600,
    image: IMAGES.desserts,
  },
  {
    id: 'three-milk-tres-leaches-dessert',
    category: 'desserts',
    name: 'Three Milk Tres Leaches Dessert',
    price: 600,
    image: IMAGES.desserts,
  },
  {
    id: 'mini-tiramisu-dessert',
    category: 'desserts',
    name: 'Mini Tiramisu Dessert',
    price: 500,
    image: IMAGES.desserts,
  },
  {
    id: 'mini-lava-dessert',
    category: 'desserts',
    name: 'Mini Lava Dessert',
    price: 600,
    image: IMAGES.desserts,
  },
  {
    id: 'creme-brulee-dessert',
    category: 'desserts',
    name: 'Creme Brulee Dessert',
    price: 500,
    image: IMAGES.desserts,
  },
  {
    id: 'raffaello-tres-leaches',
    category: 'desserts',
    name: 'Raffaello Tres Leaches',
    price: 600,
    image: IMAGES.desserts,
  },
];

export function formatPrice(amount: number | null): string {
  if (amount === null) {
    return 'Confirm on WhatsApp';
  }
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}
