import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import Icon from './AppIcon';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { toast } from 'sonner';
import { itemCategories } from '@/lib/data';

const OrderSubmissionForm = ({ onSubmitOrder }) => {
  const {
    register,
    handleSubmit,
    control,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting }
  } = useForm({
    defaultValues: {
      selectedItem: '',
      itemType: '',
      quantity: 1,
      notes: ''
    }
  });

  const selectedItem = watch('selectedItem');
  const quantity = watch('quantity');

  

  const onSubmit = async (data) => {
    try {
      // Validate if category is selected
      if (!data.selectedItem) {
        toast.error('Please select a category',{className:"bg-red-500"});
        return;
      }
  
      // Validate if item type is selected
      if (!data.itemType) {
        toast.error(`Please select a ${itemCategories[data.selectedItem]?.name} type`);
        return;
      }
  
      // Validate quantity
      if (!data.quantity || data.quantity < 1 || data.quantity > 50) {
        toast.error('Quantity must be between 1 and 50');
        return;
      }
  
      const orderData = {
        id: `ORD-${Date.now()}`,
        itemCategory: data.selectedItem,
        itemType: data.itemType,
        quantity: data.quantity,
        notes: data.notes.trim(),
        status: 'pending',
        createdAt: new Date(),
        estimatedTime: Math.floor(Math.random() * 30) + 15
      };
  
      console.log(orderData);
      // await onSubmitOrder(orderData);
      reset();
      localStorage.removeItem('orderDraft');
      toast.success('Order submitted successfully!');
    } catch (error) {
      console.error('Error submitting order:', error);
      toast.error('Failed to submit order');
    }
  };

  const handleCategorySelect = (categoryId) => {
    setValue('selectedItem', categoryId);
    setValue('itemType', ''); // Reset item type when category changes
  };

  const handleClearForm = () => {
    reset();
    localStorage.removeItem('orderDraft');
  };

  const QuantityButton = ({ onClick, icon, disabled = false }) => (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className="p-2 rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <Icon name={icon} className="w-4 h-4" />
    </button>
  );

  return (
    <div className="bg-white rounded-lg shadow-md p-6" >
      <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center">
        <Icon name="Plus" className="mr-2 text-blue-600" />
        Submit New Order
      </h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* Category Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Select Category *
          </label>
          <div className="flex justify-center gap-3">
            {Object.entries(itemCategories).map(([id, category]) => (
              <button
                key={id}
                type="button"
                onClick={() => handleCategorySelect(id)}
                className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                  selectedItem === id
                    ? `${category.color} border-current shadow-md transform scale-105`
                    : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                }`}
              >
                <div className="flex items-center justify-center space-x-2">
                  <Icon name={category.icon} className="w-6 h-6" />
                  <span className="font-medium">{category.name}</span>
                </div>
              </button>
            ))}
          </div>
          {errors.selectedItem && (
            <p className="mt-1 text-sm text-red-600">{errors.selectedItem.message}</p>
          )}
        </div>

        {/* Item Type Selection */}
        {selectedItem && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Select {itemCategories[selectedItem].name} Type *
            </label>
            <div className="grid grid-cols-2 gap-3">
              {itemCategories[selectedItem].types.map((type) => (
                <button
                  key={type.id}
                  type="button"
                  onClick={() => setValue('itemType', type.id)}
                  className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                    watch('itemType') === type.id
                      ? 'bg-blue-100 text-blue-700 border-blue-300 shadow-md'
                      : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                  }`}
                >
                  <span className="font-medium">{type.name}</span>
                </button>
              ))}
            </div>
            {errors.itemType && (
              <p className="mt-1 text-sm text-red-600">{errors.itemType.message}</p>
            )}
          </div>
        )}

        {/* Quantity Input */}
        <div>
          <label htmlFor="quantity" className="block text-sm font-medium text-gray-700 mb-2">
            Quantity *
          </label>
          <div className="flex items-center space-x-3">
            <QuantityButton
              onClick={() => setValue('quantity', Math.max(1, quantity - 1))}
              icon="Minus"
              disabled={quantity <= 1}
            />
            
            <Controller
              name="quantity"
              control={control}
              rules={{
                required: 'Quantity is required',
                min: { value: 1, message: 'Minimum quantity is 1' },
                max: { value: 50, message: 'Maximum quantity is 50' }
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  type="number"
                  min="1"
                  max="50"
                  className="w-20 text-center"
                  onChange={(e) => {
                    const value = parseInt(e.target.value) || 1;
                    field.onChange(Math.max(1, Math.min(50, value)));
                  }}
                />
              )}
            />
            
            <QuantityButton
              onClick={() => setValue('quantity', Math.min(50, quantity + 1))}
              icon="Plus"
              disabled={quantity >= 50}
            />
          </div>
          {errors.quantity && (
            <p className="mt-1 text-sm text-red-600">{errors.quantity.message}</p>
          )}
        </div>

        {/* Notes Input */}
        <div>
          <label htmlFor="notes" className="block text-sm font-medium text-gray-700 mb-2">
            Special Notes (Optional)
          </label>
          <textarea
            {...register('notes')}
            placeholder="Any special instructions or preferences..."
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
            rows="3"
            maxLength="200"
          />
          <div className="mt-1 text-xs text-gray-500 text-right">
            {watch('notes')?.length || 0}/200 characters
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end space-x-3">
          <button
            type="button"
            onClick={handleClearForm}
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