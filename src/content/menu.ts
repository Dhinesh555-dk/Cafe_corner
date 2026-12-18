/**
 * Full Cafe Corner digital menu (rendered at /menu).
 *
 * Transcribed from the live Applova menu (`site.links.menuSource`) with
 * light copy-editing for readability. Prices are in ₹.
 *
 * To change a price, rename a dish or add something new, edit it here — the
 * menu page, the search, the homepage links and the structured data all read
 * from this file.
 */

export type MenuVariant = {
  /** e.g. "Regular · 4 pc" */
  label: string;
  price: number;
};

export type FullMenuItem = {
  name: string;
  description: string;
  /** Base price (for items with variants, this is the lowest variant price). */
  price: number;
  /** Set for non-vegetarian items — shown with the red square mark. */
  nonVeg?: boolean;
  /** Shows a small "New" badge (used in the New Arrivals section). */
  isNew?: boolean;
  /** Optional size/portion options instead of a single price. */
  variants?: MenuVariant[];
};

export type FullMenuSection = {
  /** URL-safe id used for /menu#<id> anchors. */
  id: string;
  name: string;
  blurb: string;
  items: FullMenuItem[];
};

export const menuSections: FullMenuSection[] = [
  {
    id: "combo",
    name: "Combo",
    blurb: "Dinner-and-a-drink deals for one, two or the whole table.",
    items: [
      {
        name: "Fried Momos Platter Combo",
        price: 100,
        nonVeg: true,
        description:
          "Chicken, paneer and veg fried momos — two of each — for a mixed platter to share.",
      },
      {
        name: "Platter Combo",
        price: 120,
        description:
          "Smiley fries, French fries, veg nuggets, veg fingers and cheese corn nuggets, two of each.",
      },
      {
        name: "Combo 3",
        price: 155,
        description: "French fries, any veg wrap and any mojito — a full little meal.",
      },
      {
        name: "Combo 1",
        price: 160,
        description: "Ninja fries, an Arabian sandwich and a rose milk.",
      },
      {
        name: "Combo 5",
        price: 180,
        description: "Cheese corn nuggets, any noodles and any mojito.",
      },
      {
        name: "Combo 2",
        price: 220,
        description: "Smiley fries, veg burger, Cafe Corner sandwich and a cold coffee.",
      },
      {
        name: "Combo 4",
        price: 520,
        description:
          "Peri peri fries, Arabian sandwich, two double cheese burgers, two wraps, a blue mojito and a mint mojito.",
      },
    ],
  },
  {
    id: "new-arrivals",
    name: "New Arrivals",
    blurb: "Fresh off the counter — our newest additions to the menu.",
    items: [
      {
        name: "Choco Lava",
        price: 45,
        isNew: true,
        description: "A soft, moist chocolate cake with a warm, gooey molten centre.",
      },
      {
        name: "Irish Coffee",
        price: 50,
        isNew: true,
        description: "Rich coffee blended with smooth cream — a warm, velvety sip.",
      },
      {
        name: "Cheese & Corn Sandwich",
        price: 60,
        isNew: true,
        description: "Crisp toasted sandwich stuffed with melted cheese and sweet corn.",
      },
      {
        name: "Strawberry Mojito",
        price: 60,
        isNew: true,
        description: "Juicy strawberry, fresh mint, zesty lime and sparkling soda.",
      },
      {
        name: "Peri Peri Maggi",
        price: 70,
        isNew: true,
        description: "Classic Maggi tossed in smoky, spicy peri peri seasoning.",
      },
      {
        name: "Lava Love",
        price: 70,
        isNew: true,
        description:
          "Warm chocolate lava cake with a molten centre, served with creamy vanilla ice cream.",
      },
      {
        name: "Biscoff Milkshake",
        price: 95,
        isNew: true,
        description: "A creamy shake blended with caramelised Biscoff biscuits.",
      },
      {
        name: "Fried Chicken Pasta",
        price: 140,
        nonVeg: true,
        isNew: true,
        description: "Golden fried chicken bites over creamy, saucy pasta.",
      },
    ],
  },
  {
    id: "starter",
    name: "Starter",
    blurb: "Crisp, golden finger foods made for passing around.",
    items: [
      {
        name: "Cutlet (1 pc)",
        price: 20,
        description: "A crisp, breaded veg patty, seasoned and fried golden.",
      },
      {
        name: "Smiles",
        price: 30,
        description: "Golden potato smiles — crispy outside, fluffy inside. A kids’ favourite.",
      },
      {
        name: "Chilli Garlic Potato Pops",
        price: 40,
        description: "Bite-sized potato pops tossed in a bold chilli-garlic seasoning.",
      },
      {
        name: "Ninja Fries",
        price: 45,
        description: "Round, bite-sized fries — crisp outside and soft inside.",
      },
      {
        name: "Veg Fingers",
        price: 50,
        description: "Crumb-coated veggie fingers with a crunchy outside and soft centre.",
      },
      {
        name: "French Fries",
        price: 50,
        description: "Golden, crisp fries with a fluffy centre — the classic side.",
      },
      {
        name: "Veg Nuggets",
        price: 60,
        description: "Crisp, bite-sized veggie nuggets seasoned with herbs and spices.",
      },
      {
        name: "Cheese Corn Nuggets",
        price: 60,
        description: "Golden nuggets filled with melted cheese and sweet corn.",
      },
      {
        name: "Peri Peri Fries",
        price: 60,
        description: "Crisp fries tossed in a zesty, spicy peri peri seasoning.",
      },
      {
        name: "Cheesy Fries",
        price: 60,
        description: "Hot fries finished with a generous dusting of cheese seasoning.",
      },
      {
        name: "Loaded Fries",
        price: 80,
        description: "Fries piled with melted cheese, creamy mayo and fresh veggies.",
      },
      {
        name: "Chicken Jungle Fries",
        price: 100,
        nonVeg: true,
        description: "Crisp fries loaded with shredded chicken, melted cheese and mayo.",
      },
      {
        name: "Chicken Strips (3 pc)",
        price: 160,
        nonVeg: true,
        description: "Three golden-fried chicken strips — crunchy outside, juicy inside.",
      },
    ],
  },
  {
    id: "momos",
    name: "Momos",
    blurb: "Hand-folded dumplings — steamed soft, fried golden or tossed in Schezwan.",
    items: [
      {
        name: "Veg Momos (Steamed)",
        price: 70,
        description: "Steamed dumplings packed with finely chopped veggies, ginger and garlic.",
      },
      {
        name: "Veg Momos (Fried)",
        price: 70,
        description: "Crisp, golden-fried veg dumplings with a soft, juicy filling.",
      },
      {
        name: "Veg Momos (Schezwan)",
        price: 80,
        description: "Veg momos tossed in a bold, spicy Schezwan sauce.",
      },
      {
        name: "Chicken Momos (Fried)",
        price: 90,
        nonVeg: true,
        description: "Crunchy fried dumplings stuffed with minced chicken and aromatic spices.",
      },
      {
        name: "Chicken Momos (Steamed)",
        price: 90,
        nonVeg: true,
        description: "Soft steamed dumplings with a juicy minced chicken filling.",
      },
      {
        name: "Paneer Momos (Steamed)",
        price: 90,
        description: "Steamed dumplings packed with crumbled paneer and mild spices.",
      },
      {
        name: "Paneer Momos (Fried)",
        price: 90,
        description: "Golden-fried dumplings with a creamy paneer and herb filling.",
      },
      {
        name: "Paneer Momos (Schezwan)",
        price: 100,
        description: "Paneer momos tossed in a fiery, flavourful Schezwan sauce.",
      },
      {
        name: "Chicken Momos (Schezwan)",
        price: 100,
        nonVeg: true,
        description: "Chicken momos tossed in fiery Schezwan sauce with a tangy kick.",
      },
    ],
  },
  {
    id: "wrap",
    name: "Wrap",
    blurb: "Warm tortillas rolled tight with crisp veggies and house sauces.",
    items: [
      {
        name: "Veg Wrap",
        price: 60,
        description: "Fresh veggies and crunchy salad rolled in a soft, warm tortilla.",
      },
      {
        name: "Paneer Wrap",
        price: 70,
        description: "Spicy paneer tikka, crisp veggies and tasty sauces in a soft tortilla.",
      },
      {
        name: "Mushroom Wrap",
        price: 70,
        description: "Sautéed mushrooms with fresh veggies and spices, wrapped warm.",
      },
      {
        name: "Chicken Wrap",
        price: 90,
        nonVeg: true,
        description: "Crispy fried chicken, fresh veggies and creamy sauces in a soft tortilla.",
      },
    ],
  },
  {
    id: "burger",
    name: "Burger",
    blurb: "Soft buns, crunchy patties and plenty of cheese.",
    items: [
      {
        name: "Veg Burger",
        price: 60,
        description: "A fresh veggie patty with crisp lettuce and tangy sauces. No cheese.",
      },
      {
        name: "Classic Veg Burger",
        price: 70,
        description: "Veg patty topped with a slice of melty cheese — simple and satisfying.",
      },
      {
        name: "Paneer Burger",
        price: 70,
        description: "Grilled paneer tikka, fresh greens and flavourful sauces in a soft bun.",
      },
      {
        name: "Mushroom Burger",
        price: 70,
        description: "A savoury mushroom patty with fresh veggies and tangy sauces.",
      },
      {
        name: "Grilled Burger",
        price: 70,
        description: "A smoky grilled veggie patty with fresh veggies and sauces.",
      },
      {
        name: "Chicken Classic Burger",
        price: 85,
        nonVeg: true,
        description: "A juicy chicken patty with lettuce, creamy mayo and soft buns.",
      },
      {
        name: "Double Cheesy Burger",
        price: 90,
        description: "Two veggie patties with double cheese — extra cheesy, extra tasty.",
      },
      {
        name: "Chicken Double Cheesy Burger",
        price: 105,
        nonVeg: true,
        description: "Crispy chicken patty stacked with melted cheese, lettuce and mayo.",
      },
    ],
  },
  {
    id: "sandwich",
    name: "Sandwich",
    blurb: "Toasted classics and our triple-layer special.",
    items: [
      {
        name: "Cheese & Corn Sandwich",
        price: 60,
        description: "Crisp toasted sandwich with melted cheese and sweet corn.",
      },
      {
        name: "Veg Mayo Sandwich",
        price: 60,
        description: "Soft bread stuffed with fresh veggies and creamy eggless mayo.",
      },
      {
        name: "Mushroom Sandwich",
        price: 70,
        description: "Sautéed mushrooms with fresh veggies and sauces in soft bread.",
      },
      {
        name: "Paneer Sandwich",
        price: 70,
        description: "Flavourful paneer tikka with fresh veggies in soft bread.",
      },
      {
        name: "Arabian Sandwich",
        price: 85,
        description: "Our chef’s special on a pizza base — paneer, cheese and crunchy onions.",
      },
      {
        name: "Cafe Corner Special Sandwich",
        price: 85,
        description: "A triple-decker with fresh veggies and a patty layered between soft bread.",
      },
      {
        name: "Chicken Tandoori Sandwich",
        price: 90,
        nonVeg: true,
        description: "Crispy fried chicken, fresh veggies and creamy sauces in toasted bread.",
      },
    ],
  },
  {
    id: "soup",
    name: "Soup",
    blurb: "Warm bowls to start things off.",
    items: [
      {
        name: "Italian Mushroom Soup",
        price: 60,
        description: "A creamy mushroom soup with Italian herbs — warm and comforting.",
      },
      {
        name: "American Corn & Tomato Soup",
        price: 60,
        description: "Sweet corn and tangy tomato in a hearty, comforting bowl.",
      },
    ],
  },
  {
    id: "nachos",
    name: "Nachos",
    blurb: "Crunchy tortilla chips with all the good stuff on top.",
    items: [
      {
        name: "Veg Nachos",
        price: 60,
        description: "Crisp tortilla chips topped with bell peppers, onions and tomatoes.",
      },
      {
        name: "Cheese Nachos",
        price: 70,
        description: "Crunchy tortilla chips generously topped with melted cheese.",
      },
    ],
  },
  {
    id: "pizza",
    name: "Pizza",
    blurb: "Crisp golden crusts, rich tomato sauce and gooey cheese — in two sizes.",
    items: [
      {
        name: "Veg Pizza",
        price: 90,
        description:
          "Tomato sauce, melted cheese and fresh veggies — bell peppers, onions, tomatoes and olives.",
        variants: [
          { label: "Regular · 4 pc", price: 90 },
          { label: "Medium · 6 pc", price: 130 },
        ],
      },
      {
        name: "Cheese & Corn Pizza",
        price: 110,
        description: "Rich tomato sauce, gooey cheese and sweet corn kernels on a crisp crust.",
        variants: [
          { label: "Regular · 4 pc", price: 110 },
          { label: "Medium · 6 pc", price: 150 },
        ],
      },
      {
        name: "Paneer Tikka Pizza",
        price: 140,
        description:
          "Smoky, tangy paneer tikka with melted cheese, bell peppers, onions and herbs.",
        variants: [
          { label: "Regular · 4 pc", price: 140 },
          { label: "Medium · 6 pc", price: 180 },
        ],
      },
      {
        name: "Fried Chicken Pizza",
        price: 170,
        nonVeg: true,
        description:
          "Crispy fried chicken, stretchy mozzarella, onions and capsicum on a golden crust.",
        variants: [
          { label: "Regular · 4 pc", price: 170 },
          { label: "Medium · 6 pc", price: 200 },
        ],
      },
    ],
  },
  {
    id: "noodles",
    name: "Noodles",
    blurb: "Comfort in a bowl — Maggi, three ways.",
    items: [
      {
        name: "Maggi",
        price: 65,
        description: "Classic Maggi tossed with fresh vegetables and flavourful spices.",
      },
      {
        name: "Peri Peri Maggi",
        price: 70,
        description: "Classic Maggi with a smoky, spicy peri peri kick.",
      },
      {
        name: "Cheesy Maggi",
        price: 75,
        description: "Creamy melted cheese folded into classic Maggi noodles.",
      },
    ],
  },
  {
    id: "pasta",
    name: "Pasta",
    blurb: "Creamy white sauce or tangy red, cooked to order.",
    items: [
      {
        name: "Mac & Cheese Macaroni Pasta",
        price: 80,
        description:
          "Creamy, cheesy white sauce with tender macaroni, sweet corn and extra cheese.",
      },
      {
        name: "Red Sauce Pasta",
        price: 90,
        description: "Spiral fusilli in a tangy tomato sauce with crunchy capsicum and carrot.",
      },
      {
        name: "Fried Chicken Pasta",
        price: 140,
        nonVeg: true,
        description: "Golden fried chicken bites over creamy, saucy pasta.",
      },
    ],
  },
  {
    id: "hot-beverages",
    name: "Hot Beverages",
    blurb: "From a quick cup of tea to a slow, creamy Irish coffee.",
    items: [
      {
        name: "Dip Tea",
        price: 18,
        description: "Traditional and comforting — steeped to order for a classic cup.",
      },
      {
        name: "Coffee",
        price: 20,
        description: "A quick, flavourful cup of hot coffee — perfect any time of day.",
      },
      {
        name: "Milk",
        price: 20,
        description: "Pure, fresh and wholesome — warm milk, simply done.",
      },
      {
        name: "Black Coffee",
        price: 20,
        description: "Bold, strong and unsweetened — just pure coffee.",
      },
      {
        name: "Black Tea",
        price: 20,
        description: "Classic and robust — a timeless cup of black tea.",
      },
      {
        name: "Lemon Tea",
        price: 20,
        description: "Black tea with a tangy twist of fresh lemon.",
      },
      {
        name: "Irish Coffee",
        price: 50,
        description: "Rich coffee blended with smooth cream — warm, velvety comfort.",
      },
      {
        name: "Hot Milo",
        price: 60,
        description: "A rich, warm chocolate-malt drink — cosy and energising.",
      },
      {
        name: "Hot Chocolate",
        price: 60,
        description: "Warm, creamy and chocolatey — a cosy treat any time.",
      },
    ],
  },
  {
    id: "cold-beverages",
    name: "Cold Beverages",
    blurb: "Thick milkshakes, fizzy mojitos and cold coffee for warm Trichy afternoons.",
    items: [
      {
        name: "Water Bottle",
        price: 18,
        description: "Pure and refreshing — essential hydration, any time.",
      },
      {
        name: "Rose Milk",
        price: 40,
        description: "Sweet, floral and creamy — chilled milk infused with rose.",
      },
      {
        name: "Vanilla Milkshake",
        price: 60,
        description: "Creamy, sweet and timeless — the classic vanilla shake.",
      },
      {
        name: "Black Currant Mojito",
        price: 60,
        description: "Tart black currant and mint over fizzy soda.",
      },
      {
        name: "Blue Mojito",
        price: 60,
        description: "Cool, vibrant and fizzy — refreshing mint with a splash of blue.",
      },
      {
        name: "Bubble Gum Mojito",
        price: 60,
        description: "Playful, fruity and bubbly — a mojito with sweet bubble gum flavour.",
      },
      {
        name: "Mint Mojito",
        price: 60,
        description: "Refreshing mint and zesty lime in a cool, fizzy mocktail.",
      },
      {
        name: "Sugar Baby Mojito",
        price: 60,
        description: "Fizzy soda with mint, lime, strawberry and watermelon — sweet and refreshing.",
      },
      {
        name: "Strawberry Mojito",
        price: 60,
        description: "Juicy strawberry, fresh mint, zesty lime and sparkling soda.",
      },
      {
        name: "Strawberry Milkshake",
        price: 70,
        description: "Fresh, fruity and smooth — a classic strawberry shake.",
      },
      {
        name: "Chocolate Milkshake",
        price: 70,
        description: "Rich, velvety chocolate blended thick and creamy.",
      },
      {
        name: "Oreo Milkshake",
        price: 80,
        description: "Creamy shake loaded with crunchy Oreo cookies.",
      },
      {
        name: "KitKat Milkshake",
        price: 80,
        description: "Crunchy KitKat blended into a creamy chocolate shake.",
      },
      {
        name: "Cold Milo Shake",
        price: 80,
        description: "Chilled, creamy and full of chocolatey Milo goodness.",
      },
      {
        name: "Butterscotch Milkshake",
        price: 80,
        description: "Smooth, sweet and buttery — classic butterscotch in a glass.",
      },
      {
        name: "Cold Coffee",
        price: 80,
        description: "Slow-blended, thick and creamy — a house favourite on warm afternoons.",
      },
      {
        name: "Rasmalai Milkshake",
        price: 90,
        description: "A creamy milkshake blended with traditional rasmalai.",
      },
      {
        name: "Biscoff Milkshake",
        price: 95,
        description: "Creamy shake with caramelised Biscoff biscuits.",
      },
    ],
  },
  {
    id: "desserts",
    name: "Desserts",
    blurb: "A sweet finish — from single scoops to full-on chocolate.",
    items: [
      {
        name: "Vanilla Ice Cream Scoop",
        price: 25,
        description: "Smooth, creamy vanilla — simple, sweet and satisfying.",
      },
      {
        name: "Butterscotch Ice Cream",
        price: 25,
        description: "Creamy butterscotch scoop with a delightful crunch.",
      },
      {
        name: "Chocolate Ice Cream",
        price: 25,
        description: "Smooth, velvety chocolate — for true chocolate lovers.",
      },
      {
        name: "Strawberry Ice Cream",
        price: 25,
        description: "Creamy strawberry scoop with a fruity, sweet finish.",
      },
      {
        name: "Choco Lava",
        price: 45,
        description: "A soft chocolate cake with a warm, gooey molten centre.",
      },
      {
        name: "Brownie",
        price: 50,
        description: "Rich, fudgy and irresistibly chocolaty.",
      },
      {
        name: "Lava Love",
        price: 70,
        description:
          "Warm chocolate lava cake with a molten centre and a scoop of vanilla ice cream.",
      },
      {
        name: "Chill Tower",
        price: 80,
        description: "Triple-layered ice cream — a towering cool treat.",
      },
      {
        name: "Brownie with Ice Cream",
        price: 80,
        description: "Warm fudgy brownie served with a scoop of creamy ice cream.",
      },
      {
        name: "Death by Chocolate",
        price: 90,
        description: "Fudgy brownie with creamy chocolate ice cream — double chocolate indulgence.",
      },
    ],
  },
  {
    id: "dips-add-ons",
    name: "Dips & Add-ons",
    blurb: "Little extras that make every bite better.",
    items: [
      {
        name: "Mayonnaise Dip",
        price: 10,
        description: "Smooth, creamy and 100% eggless mayo — perfect with fries and snacks.",
      },
      {
        name: "BBQ Dip",
        price: 12,
        description: "Smoky, tangy and slightly sweet — great with fried or grilled snacks.",
      },
      {
        name: "Peri Peri Dip",
        price: 12,
        description: "Fiery, zesty and full of flavour — a spicy kick for every bite.",
      },
      {
        name: "Cheese Dip",
        price: 15,
        description: "Rich, creamy and irresistibly cheesy — made for fries and nachos.",
      },
      {
        name: "Extra Cheese Slice",
        price: 20,
        description: "An extra layer of melted cheese for your burger or sandwich.",
      },
    ],
  },
];

/** Number of dishes & drinks listed (pizza sizes are grouped as one dish). */
export const menuDishCount = menuSections.reduce((total, section) => total + section.items.length, 0);

/** Lowest price on the menu — used in the menu page intro. */
export const menuLowestPrice = Math.min(
  ...menuSections.flatMap((section) =>
    section.items.flatMap((item) => (item.variants ? item.variants.map((v) => v.price) : [item.price])),
  ),
);
