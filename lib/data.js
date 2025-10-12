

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
  }
};


export const arr = [
  {
    id: 'order_001',
    itemType: 'pizza',
    quantity: 2,
    notes: 'Extra cheese, thin crust',
    submittedAt: new Date('2024-01-15T10:30:00'),
    status: 'submitted'
  },
  {
    id: 'order_002',
    itemType: 'shawarma',
    quantity: 1,
    notes: 'No onions, extra garlic sauce',
    submittedAt: new Date('2024-01-15T11:15:00'),
    status: 'submitted'
  },
  {
    id: 'order_003',
    itemType: 'cake',
    quantity: 3,
    notes: 'Birthday cake with chocolate frosting',
    submittedAt: new Date('2024-01-15T14:45:00'),
    status: 'submitted'
  },
  {
    id: 'order_004',
    itemType: 'pizza',
    quantity: 4,
    notes: 'Pepperoni and mushrooms',
    submittedAt: new Date('2024-01-15T15:10:00'),
    status: 'submitted'
  },
  {
    id: 'order_005',
    itemType: 'shawarma',
    quantity: 2,
    notes: 'Add pickles, spicy',
    submittedAt: new Date('2024-01-15T16:00:00'),
    status: 'submitted'
  },
  {
    id: 'order_006',
    itemType: 'cake',
    quantity: 1,
    notes: 'Gluten-free, vanilla',
    submittedAt: new Date('2024-01-15T17:25:00'),
    status: 'submitted'
  },
  {
    id: 'order_007',
    itemType: 'pizza',
    quantity: 5,
    notes: 'Family size, extra olives',
    submittedAt: new Date('2024-01-15T18:15:00'),
    status: 'submitted'
  },
  {
    id: 'order_008',
    itemType: 'cake',
    quantity: 2,
    notes: 'Red velvet, cream cheese frosting',
    submittedAt: new Date('2024-01-15T18:45:00'),
    status: 'submitted'
  }
];