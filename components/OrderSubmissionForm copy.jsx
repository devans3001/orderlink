

import React, { useState, useEffect } from 'react';
import Icon from './AppIcon';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';

const OrderSubmissionForm = ({ onSubmitOrder }) => {
    const [selectedItem, setSelectedItem] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [notes, setNotes] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);

    const itemTypes = [
        { id: 'pizza', name: 'Pizza', icon: 'Pizza', color: 'bg-red-100 text-red-700 border-red-200' },
        { id: 'shawarma', name: 'Shawarma', icon: 'Sandwich', color: 'bg-yellow-100 text-yellow-700 border-yellow-200' },
        { id: 'cake', name: 'Cake', icon: 'Cake', color: 'bg-pink-100 text-pink-700 border-pink-200' }
    ];

    // Auto-save draft data
    useEffect(() => {
        const savedDraft = localStorage.getItem('orderDraft');
        if (savedDraft) {
            const draft = JSON.parse(savedDraft);
            setSelectedItem(draft.selectedItem || '');
            setQuantity(draft.quantity || 1);
            setNotes(draft.notes || '');
        }
    }, []);

    useEffect(() => {
        const draft = { selectedItem, quantity, notes };
        localStorage.setItem('orderDraft', JSON.stringify(draft));
    }, [selectedItem, quantity, notes]);



    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedItem) {
            toast.info('Please select an item type');
        }
        if (quantity < 1 || quantity > 50) {
            toast.info('Quantity must be between 1 and 50');
        }

        setIsSubmitting(true);
        try {
            const orderData = {
                id: `ORD-${Date.now()}`,
                itemType: selectedItem,
                quantity,
                notes: notes.trim(),
                status: 'pending',
                createdAt: new Date(),
                estimatedTime: Math.floor(Math.random() * 30) + 15 // 15-45 minutes
            };

            await onSubmitOrder(orderData);
            // Clear form after successful submission
            setSelectedItem('');
            setQuantity(1);
            setNotes('');
            localStorage.removeItem('orderDraft');
        } catch (error) {
            console.error('Error submitting order:', error);
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleQuantityChange = (e) => {
        const value = parseInt(e.target.value) || 1;
        setQuantity(Math.max(1, Math.min(50, value)));
    };

    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                <Icon name="Plus" className="mr-2 text-blue-600" />
                Submit New Order
            </h2>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Item Selection */}
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-3">
                        Select Item Type *
                    </label>
                    <div className="grid grid-cols-2 gap-3">
                        {itemTypes.map((item) => (
                            <button
                                key={item.id}
                                type="button"
                                onClick={() => setSelectedItem(item.id)}
                                className={`p-4 rounded-lg border-2 transition-all duration-200 ${selectedItem === item.id
                                        ? `${item.color} border-current shadow-md transform scale-105`
                                        : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                                    }`}
                            >
                                <div className="flex items-center justify-center space-x-2">
                                    <Icon name={item.icon} className="w-6 h-6" />
                                    <span className="font-medium">{item.name}</span>
                                </div>
                            </button>
                        ))}
                    </div>

                </div>

                {/* Quantity Input */}
                <div>
                    <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
                        Quantity *
                    </label>
                    <div className="flex items-center space-x-3">
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                            className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                            <Icon name="Minus" className="w-4 h-4" />
                        </button>
                        <Input
                            id="quantity"
                            type="number"
                            min="1"
                            max="50"
                            value={quantity}
                            onChange={handleQuantityChange}
                            className="w-20 text-center"
                        />
                        <button
                            type="button"
                            onClick={() => setQuantity(Math.min(50, quantity + 1))}
                            className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 transition-colors"
                        >
                            <Icon name="Plus" className="w-4 h-4" />
                        </button>
                    </div>

                </div>

                {/* Notes Input */}
                <div>
                    <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
                        Special Notes (Optional)
                    </label>
                    <textarea
                        id="notes"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Any special instructions or preferences..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                        rows="3"
                        maxLength="200"
                    />
                    <div className="mt-1 text-xs text-gray-500 text-right">
                        {notes.length}/200 characters
                    </div>
                </div>

                {/* Submit Button */}
                <div className="flex justify-end space-x-3">
                    <button
                        type="button"
                        onClick={() => {
                            setSelectedItem('');
                            setQuantity(1);
                            setNotes('');
                            localStorage.removeItem('orderDraft');
                        }}
                        className="px-4 py-2 text-gray-600 border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                        Clear Form
                    </button>
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                    >
                        {isSubmitting ? (
                            <>
                                <Icon name="Loader2" className="w-4 h-4 mr-2 animate-spin" />
                                Submitting...
                            </>
                        ) : (
                            <>
                                <Icon name="Send" className="w-4 h-4 mr-2" />
                                Submit Order
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </div>
    );
};

export default OrderSubmissionForm;