window.alRayesMenu = [
  {
    category: "Sides / Appetizers",
    items: [
      { name: "Rayes Hummus", options: [{ label: "Small", price: 6.99 }, { label: "Large", price: 9.99 }] },
      { name: "Hummus", options: [{ label: "Small", price: 4.99 }, { label: "Large", price: 7.99 }] },
      { name: "Baba Ghanouj", options: [{ label: "Small", price: 4.99 }, { label: "Large", price: 7.99 }] },
      { name: "Garlic Spread (Toum)", options: [{ label: "Small", price: 4.99 }, { label: "Large", price: 7.99 }] },
      { name: "House Salad", options: [{ label: "Small", price: 4.99 }, { label: "Large", price: 7.99 }] },
      { name: "Fattoush", options: [{ label: "Small", price: 4.99 }, { label: "Large", price: 7.99 }] }
    ]
  },
  {
    category: "Raw Meat",
    note: "Sold by the pound. Dine-in orders include hot fresh bread, a vegetable plate, and olive oil.",
    items: ["Kofta", "Frakeh", "Kibbee", "Malsi", "Seekhany (Fine Knife-Cut Meat)", "Liver (Sawda)"].map(name => ({ name, options: [{ label: "Per pound", price: 15.99 }] }))
  },
  {
    category: "Burgers",
    note: "Served on a mini Rayes pita.",
    items: [
      { name: "Beef Burger", description: "Tomato, lettuce, pickles, Rayes sauce", price: 7.99 },
      { name: "Chicken Burger", description: "Garlic, tomato, pickles, lettuce", price: 7.99 },
      { name: "Kafta Burger", description: "Hummus, tomato, onion, pickles", price: 7.99 },
      { name: "Sojok Burger", description: "Garlic, tomato, pickles, pomegranate molasses", price: 7.99 },
      { name: "Makanek Burger", description: "Garlic, tomato, pickles, pomegranate molasses", price: 7.99 }
    ].map(item => ({ ...item, options: [{ label: "Each", price: item.price }] }))
  },
  {
    category: "Grill",
    note: "Meats priced by the pound or skewer, as listed.",
    items: [
      { name: "Ribeye or New York", options: [{ label: "Per pound", price: 24.99 }, { label: "Skewer", price: null }] },
      { name: "Shish Kabob (Cubes)", options: [{ label: "Per pound", price: 19.99 }, { label: "Skewer", price: 6.49 }] },
      { name: "Kafta", options: [{ label: "Per pound", price: 15.99 }, { label: "Skewer", price: 5.49 }] },
      { name: "Lamb Kabob (Cubes)", options: [{ label: "Per pound", price: 29.99 }, { label: "Skewer", price: 9.99 }] },
      { name: "Lamb Chops (French Cut)", options: [{ label: "Per pound", price: 29.99 }, { label: "Skewer", price: 9.99 }] },
      { name: "Lamb Kafta", options: [{ label: "Per pound", price: 15.99 }, { label: "Skewer", price: 5.49 }] },
      { name: "Beef Liver", options: [{ label: "Per pound", price: 15.99 }, { label: "Skewer", price: 4.49 }] },
      { name: "Chicken Tawook", options: [{ label: "Per pound", price: 15.99 }, { label: "Skewer", price: 5.49 }] },
      { name: "Veggie Skewer", options: [{ label: "Skewer", price: 2.99 }] }
    ]
  },
  {
    category: "Sandwiches",
    items: [
      { name: "Shish Kabob", description: "Hummus, tomato, onion, parsley" },
      { name: "Kafta", description: "Hummus, tomato, onion, parsley" },
      { name: "Beef Liver", description: "Garlic, tomato, onion, parsley, pickles" },
      { name: "Lamb Kabob", description: "Hummus, tomato, onion, parsley" },
      { name: "Lamb Kafta", description: "Hummus, tomato, onion, parsley" },
      { name: "Makanek", description: "Garlic, tomato, onion, pickles, pomegranate molasses" },
      { name: "Sojok", description: "Garlic, tomato, onion, pickles, pomegranate molasses" },
      { name: "Chicken Tawook", description: "Garlic, tomato, onion, pickles" }
    ].map(item => ({ ...item, options: [{ label: "Each", price: 7.99 }] }))
  },
  {
    category: "Baked Meat Trays",
    note: "Comes with hot fresh bread.",
    items: [
      { name: "Beef Chunks (Shareh Lahmeh)", options: [{ label: "Small", price: 24.99 }, { label: "Large", price: 48.99 }] },
      { name: "Kafta", options: [{ label: "Small", price: 19.99 }, { label: "Large", price: 34.99 }] },
      { name: "Beef Liver", options: [{ label: "Small", price: 17.99 }, { label: "Large", price: 34.99 }] },
      { name: "Makanek", options: [{ label: "Small", price: 19.99 }, { label: "Large", price: 39.99 }] },
      { name: "Sojok", options: [{ label: "Small", price: 19.99 }, { label: "Large", price: 39.99 }] }
    ]
  },
  {
    category: "Araayes",
    note: "With mayo, tomato, and pickles.",
    items: ["Kofta", "Makanek", "Sojok"].map(name => ({ name, options: [{ label: "Each", price: 9.99 }] }))
  },
  {
    category: "Mana’eesh",
    note: "Flatbread with toppings. Sizes: Small 8-inch, Medium 10-inch, Large 12-inch long. Sandwich add-on: $1 small, $2 medium or large.",
    items: [
      { name: "Za’atar (Thyme)", prices: [2, 3.5, 4.5] },
      { name: "Cheese", prices: [3, 5, 6.5] },
      { name: "Akkawi Cheese", prices: [3.5, 5.5, 7.5] },
      { name: "Kishik (Dried Yogurt & Cracked Wheat)", prices: [3, 5, 6.5] },
      { name: "Veggie", prices: [3, 5, 6.5] },
      { name: "Spinach", prices: [3, 5, 6.5] },
      { name: "Mhamara (Spicy Manoushe)", prices: [3, 5, 6.5] },
      { name: "Pizza (Cheese with Pizza Sauce)", prices: [3, 5, 6.5] },
      { name: "Meat", prices: [3.5, 5.5, 7.5] },
      { name: "Kafta", prices: [3.5, 5.5, 7.5] },
      { name: "Sojok", prices: [3.5, 5.5, 7.5] },
      { name: "Rayes Cheese", prices: [4, 6, 7.5] },
      { name: "Rayes Cheese Kafta", prices: [5, 7, 9] },
      { name: "Seekhany Meat", prices: null }
    ].map(item => ({ name: item.name, options: item.prices ? item.prices.map((price, index) => ({ label: ["Small 8\"", "Medium 10\"", "Large 12\" long"][index], price })) : [{ label: "Ask for price", price: null }] }))
  },
  {
    category: "Mixed Mana’eesh",
    note: "Flatbread with mixed toppings. Sandwich add-on: $1 small, $2 medium or large.",
    items: [
      { name: "Za’atar with Cheese", prices: [3, 5, 6.5] },
      { name: "Za’atar with Baked Veggies", prices: [3.5, 5.5, 6.5] },
      { name: "Za’atar with Labneh", prices: [3.5, 5, 5.5] },
      { name: "Half Cheese, Half Za’atar", prices: [3.5, 5.5, 7] },
      { name: "Mixed Cheese", prices: [3.5, 5.5, 7] },
      { name: "Akkawi with Za’atar", prices: [3.5, 6, 7.5] },
      { name: "Spinach with Cheese", prices: [3.5, 6, 7.5] },
      { name: "Broccoli with Cheese", prices: [3.5, 6, 7.5] },
      { name: "Turkey or Lunch Meat with Cheese", prices: [3.5, 6, 7.5] },
      { name: "Meat and Cheese", prices: [3.5, 6, 7.5] },
      { name: "Kafta and Cheese", prices: [3.75, 6, 7.5] },
      { name: "Sojok and Cheese", prices: [3.5, 6, 7.5] },
      { name: "Kishik and Cheese", prices: [3.5, 6, 7.5] },
      { name: "Mhamara and Cheese", prices: [3.5, 6, 7.5] },
      { name: "Eggs and Cheese", prices: [4, 6, 8] },
      { name: "Meat and Eggs", prices: [4, 6, 8] },
      { name: "Sojok and Eggs", prices: [4, 6, 8] },
      { name: "Veggie and Cheese", prices: [3.5, 5.5, 7] },
      { name: "Potatoes and Eggs", prices: [6, 7, 8] }
    ].map(item => ({ name: item.name, options: item.prices.map((price, index) => ({ label: ["Small 8\"", "Medium 10\"", "Large 12\" long"][index], price })) }))
  },
  {
    category: "Mini Pies",
    items: ["Rayes Pizza", "Pizza", "Spinach", "Spinach with Cheese", "Cheese", "Sambosa", "Sfiha (Meat)"].map(name => ({ name, options: [{ label: "Each", price: 1 }, { label: "Half dozen", price: 5 }, { label: "Dozen", price: 10 }] }))
  },
  {
    category: "Specials",
    items: [
      { name: "The Boat", description: "Eggs, cheese, parsley. Add $2 for pepperoni, sojok, kafta, turkey, or bologna.", price: 12 },
      { name: "Taj Al Rayes", description: "Cheese, za’atar, mozzarella, sojok, and kafta", price: 10 },
      { name: "Lebanese Flag", price: 9 },
      { name: "Titanic", description: "2-foot long; choose 3 toppings from the mana’eesh varieties", price: 25 },
      { name: "Duplex (Za’atar + Cheese)", price: 11 },
      { name: "Duplex (Kishik + Cheese)", price: 12 }
    ].map(item => ({ ...item, options: [{ label: "Each", price: item.price }] }))
  },
  {
    category: "Rayes Pita (Sesame Bread)",
    items: [
      { name: "Cheese", prices: [7, 9] },
      { name: "Cheese and Turkey", prices: [9, 10] },
      { name: "Cheese and Lunch Meat (Bologna)", prices: [9, 10] },
      { name: "Cheese and Pepperoni", prices: [9, 10] },
      { name: "Akkawi Cheese", prices: [8, 9] },
      { name: "Za’atar (Thyme)", prices: [7, 8] },
      { name: "Za’atar + Cheese", prices: [8, 9] },
      { name: "Sojok", prices: [9, 10] },
      { name: "Sojok and Cheese", prices: [9, 10] },
      { name: "Kafta", prices: [9, 10] },
      { name: "Kafta and Cheese", prices: [10, 10] }
    ].map(item => ({ name: item.name, options: item.prices.map((price, index) => ({ label: ["Small", "Large"][index], price })) }))
  },
  {
    category: "Mana’eesh by the Dozen",
    note: "All varieties available in 6-inch size; ask for price.",
    items: [
      { name: "Meat", price: 18 },
      { name: "Za’atar", price: 15 },
      { name: "Cheese", price: 18 },
      { name: "Akkawi Cheese", price: 18 }
    ].map(item => ({ name: item.name, options: [{ label: "Dozen", price: item.price }] }))
  },
  {
    category: "Croissants",
    items: [
      { name: "Za’atar", price: 3 },
      { name: "Cheese", price: 3.5 },
      { name: "Strawberry & Cream Cheese", price: 3.5 },
      { name: "Chocolate", price: 3.5 }
    ].map(item => ({ name: item.name, options: [{ label: "Each", price: item.price }] }))
  },
  {
    category: "Calzones",
    items: ["Pepperoni & Cheese", "Turkey & Cheese", "Veggie & Cheese", "Bologna & Cheese"].map(name => ({ name, options: [{ label: "Each", price: 7 }] }))
  },
  {
    category: "Pizza",
    items: [{ name: "Pizza", options: [{ label: "Small 12\"", price: 10 }, { label: "Medium 14\"", price: 12 }, { label: "Large 16\"", price: 14 }] },
      { name: "Additional Topping", options: [{ label: "Each", price: 1 }] }]
  },
  {
    category: "Jreesh Dough",
    items: [{ name: "Jreesh Dough Add-on", options: [{ label: "Medium", price: 1 }, { label: "Large", price: 2 }] }]
  }
];