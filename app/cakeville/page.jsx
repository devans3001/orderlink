"use client"
import Icon from '@/components/AppIcon';
import OrderSubmissionForm from '@/components/OrderSubmissionForm';
import Link from 'next/link';
import React, { useState, useEffect } from 'react';
import RecentOrder from './RecentOrder';


const CakeVilleRequestDashboard = () => {
  const [submittedOrders, setSubmittedOrders] = useState([]);
  // const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const arr = [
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
  // Load submitted orders from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('submittedOrders');
    if (savedOrders) {
      setSubmittedOrders(JSON.parse(savedOrders));
    }
  }, []);

  const handleOrderSubmission = (orderData) => {
    // Simulate API call

    const newOrder = {
      ...orderData,
      submittedAt: new Date(),
      status: 'submitted'
    };


    console.log(newOrder);
  };


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Icon name="ChefHat" className="h-8 w-8 text-blue-600 mr-3" />
              <div>
                <h1 className="text-xl font-semibold text-gray-900">Cake Ville Request Dashboard</h1>
                <p className="text-sm text-gray-600">Submit orders to the production team</p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Link
                href="/production-management-dashboard"
                className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 transition-colors"
              >
                <Icon name="Settings" className="w-4 h-4 mr-2" />
                Production Dashboard
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">


        <div className="flex flex-col md:flex-row gap-8">
          {/* Order Submission Form */}
          <div className="flex-1 h-full">
            <OrderSubmissionForm onSubmitOrder={handleOrderSubmission} />
          </div>


          <RecentOrder submittedOrders={[...arr]} />
        </div>


        {/* Help Card */}
        <div className="mt-6 bg-blue-50 rounded-lg p-6 border border-blue-200">
          <div className="flex items-start">
            <Icon name="HelpCircle" className="h-5 w-5 text-blue-600 mt-0.5 mr-3 flex-shrink-0" />
            <div>
              <h4 className="text-sm font-medium text-blue-900">Need Help?</h4>
              <p className="text-sm text-blue-700 mt-1">
                Select your desired item, specify quantity, add any special instructions, and submit your order to the production team.
              </p>
              <p className="text-xs text-blue-600 mt-2">
                Orders are typically processed within 15-45 minutes depending on complexity.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default CakeVilleRequestDashboard;
