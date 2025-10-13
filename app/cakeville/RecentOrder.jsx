

import Icon from '@/components/AppIcon'
import { ScrollArea } from '@/components/ui/scroll-area'
import { getDateRange, getItemColor, getItemIcon, getStatusColor, truncateWords } from '@/lib/helper'
import { formatDistanceToNow, isWithinInterval } from 'date-fns'
import React, { useMemo, useState } from 'react'
import FilterRecentOrder from './FilterRecentOrder'

{/* Recent Orders Sidebar */ }
function RecentOrder({ submittedOrders = [] }) {

    const [filter,setFilter] = useState('today')

    // Filter orders based on selected time range
    const filteredOrders = useMemo(() => {
        const dateRange = getDateRange(filter);
        
        if (!dateRange.start) {
            return submittedOrders; // Return all orders for 'all' filter
        }

        return submittedOrders.filter(order => {
            const orderDate = new Date(order.createdAt || order.orderDate);
            return isWithinInterval(orderDate, { 
                start: dateRange.start, 
                end: dateRange.end 
            });
        }).sort((a, b) => {
            return new Date(b.createdAt || b.orderDate) - new Date(a.createdAt || a.orderDate);
        });;
    }, [submittedOrders, filter]);

    return (
        <div className="w-90">
            <div className="bg-white rounded-lg shadow-md p-6">
                <div className="flex items-center justify-between mb-4">
                    <h3 className="text-lg font-medium text-gray-900 flex gap-1">Recent Orders 

                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                        {filteredOrders?.length}
                    </span>
                    </h3>

                  <FilterRecentOrder setFilter={setFilter}/>
                </div>


                {filteredOrders?.length === 0 ? (
                    <div className="text-center py-8">
                        <Icon name="Package" className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No orders submitted yet</p>
                        <p className="text-xs text-gray-400 mt-1">Your recent orders will appear here</p>
                    </div>
                ) : (
                    <ScrollArea className={`h-[425px] p-4`}>
                        <div className="space-y-3">
                            {filteredOrders?.map((order) => (
                                <div
                                    key={order?.id}
                                    className="border border-gray-200 rounded-lg p-3 hover:shadow-sm transition-shadow"
                                >
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-start space-x-3">
                                            <div className={`p-2 rounded-md border ${getItemColor(order?.itemType)}`}>
                                                <Icon name={getItemIcon(order?.itemType)} className="w-4 h-4" />
                                            </div>
                                            <div className=" flex-1">
                                                <p className="text-sm font-medium text-gray-900 capitalize">
                                                    {order?.itemName}
                                                </p>
                                                <p className="text-xs text-gray-500">Qty: {order?.quantity}</p>
                                                {order?.notes && (
                                                    <p className="text-xs text-gray-400 mt-1" title={order?.notes}>
                                                        {truncateWords(order?.notes, 3)}
                                                    </p>
                                                )}
                                            </div>
                                        </div>

                                        <div className="flex flex-col items-end space-y-1">
                                            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(order?.status)}`}>
                                                {order?.status}
                                            </span>
                                            <p className="text-xs text-gray-400">
                                            {formatDistanceToNow(new Date(order?.createdAt), { addSuffix: true })} 
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </ScrollArea>
                )}

            </div>



        </div>

    )
}

export default RecentOrder