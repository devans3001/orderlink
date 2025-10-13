

export const itemCategories = {
  pizza: {
    name: 'Pizza',
    icon: 'Pizza',
    color: 'bg-red-100 text-red-700 border-red-200',
    types: [
      { id: 'margherita', name: 'Margherita' },
      { id: 'pepperoni', name: 'Pepperoni' },
      { id: 'vegetarian', name: 'Vegetarian' },
      { id: 'supreme', name: 'Supreme' }
    ]
  },
  shawarma: {
    name: 'Shawarma',
    icon: 'Sandwich',
    color: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    types: [
      { id: 'chicken', name: 'Chicken Shawarma' },
      { id: 'beef', name: 'Beef Shawarma' },
      { id: 'mixed', name: 'Mixed Shawarma' },
      { id: 'vegetarian', name: 'Vegetarian Shawarma' }
    ]
  },
  cake: {
    name: 'Cake',
    icon: 'Cake',
    color: 'bg-pink-100 text-pink-700 border-pink-200',
    types: [
      { id: 'chocolate', name: 'Chocolate Cake' },
      { id: 'vanilla', name: 'Vanilla Cake' },
      { id: 'red-velvet', name: 'Red Velvet' },
      { id: 'cheesecake', name: 'Cheesecake' }
    ]
  },
  sandwich: {
    name: 'Sandwich',
    icon: 'Beef',
    color: 'bg-blue-100 text-blue-700 border-blue-200',
    types: [
      { id: 'chicken', name: 'Chicken Sandwich' },
      { id: 'beef', name: 'Beef Sandwich' },
      { id: 'mixed', name: 'Mixed Sandwich' },
      { id: 'vegetarian', name: 'Vegetarian Sandwich' }
    ]
  }
};



const now = new Date();
const yesterday = new Date();
yesterday.setDate(now.getDate() - 1);

const test = [
  {
      id: "ord_001",
      itemName: "Margherita Pizza",
      itemType: "pizza",
      quantity: 2,
      notes: "Extra cheese, thin crust",
      status: "pending",
      createdAt: new Date(now.getTime() - 15 * 60 * 1000), // today, 15 minutes ago
      updatedAt: new Date(now.getTime() - 15 * 60 * 1000)
  },
  {
      id: "ord_002",
      itemName: "Chicken Shawarma",
      itemType: "shawarma",
      quantity: 1,
      notes: "No onions, extra sauce",
      status: "pending",
      createdAt: new Date(now.getTime() - 30 * 60 * 1000), // today, 30 minutes ago
      updatedAt: new Date(now.getTime() - 10 * 60 * 1000)
  },
  {
      id: "ord_003",
      itemName: "Classic Burger",
      itemType: "burger",
      quantity: 3,
      notes: "Medium rare, no pickles",
      status: "done",
      createdAt: new Date(yesterday.getTime() + 9 * 60 * 60 * 1000), // yesterday, 9:00am
      updatedAt: new Date(yesterday.getTime() + 11 * 60 * 60 * 1000) // yesterday, 11:00am
  },
  {
      id: "ord_004",
      itemName: "Chocolate Cake",
      itemType: "cake",
      quantity: 1,
      notes: "Birthday cake with candles",
      status: "pending",
      createdAt: new Date(yesterday.getTime() + 15 * 60 * 60 * 1000), // yesterday, 3:00pm
      updatedAt: new Date(yesterday.getTime() + 15 * 60 * 60 * 1000)
  },
  {
      id: "ord_005",
      itemName: "Pepperoni Pizza",
      itemType: "pizza",
      quantity: 2,
      notes: "",
      status: "pending",
      createdAt: new Date(now.getTime() - 20 * 60 * 1000), // today, 20 minutes ago
      updatedAt: new Date(now.getTime() - 5 * 60 * 1000)
  },
  {
      id: "ord_006",
      itemName: "Beef Burger",
      itemType: "burger",
      quantity: 1,
      notes: "Well done, extra fries",
      status: "pending",
      createdAt:  new Date(Date.now() - (24 * 60 * 60 * 1000) - (15 * 60 * 1000)), // yesterday, 8:00pm
      updatedAt: new Date(yesterday.getTime() + 20 * 60 * 60 * 1000)
  }
]

// Update all orders in proArr: set createdAt to current time and remove updatedAt
export const proArr =test.map(order => {
  // order.createdAt = new Date();
  delete order.updatedAt;
  return order;
});



export const arr = [
  {
    id: 'order_001',
    itemName: 'Margherita Pizza',
    itemType: 'pizza',
    quantity: 2,
    notes: 'Extra cheese, thin crust',
    // today minus 3 hours from current time
    createdAt: new Date(Date.now() - 3 * 60 * 60 * 1000),
    status: 'pending'
  },
  {
    id: 'order_002',
    itemName: 'Special Shawarma',
    itemType: 'shawarma',
    quantity: 1,
    notes: 'No onions, extra garlic sauce',
    // today minus 90 minutes from current time
    createdAt: new Date(Date.now() - 90 * 60 * 1000),
    status: 'pending'
  },
  {
    id: 'order_003',
    itemName: 'HBD Cake 11"',
    itemType: 'cake',
    quantity: 3,
    notes: 'Birthday cake with chocolate frosting',
    createdAt: new Date(Date.now() - (24 * 60 * 60 * 1000) - (15 * 60 * 1000)),
    status: 'pending'
  }
];