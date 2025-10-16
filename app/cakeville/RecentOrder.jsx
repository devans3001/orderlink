"use client"

import Icon from '@/components/AppIcon'
import { ScrollArea } from '@/components/ui/scroll-area'
import { getDateRange} from '@/lib/helper'
import {  isWithinInterval } from 'date-fns'
import React, { useMemo, useState } from 'react'
import FilterRecentOrder from './FilterRecentOrder'
import CakeTable from './CakeTable'
import { useOrder } from '@/lib/useOrder'

{/* Recent Orders Sidebar */ }
function RecentOrder() {
    const { data: submittedOrders, isLoading } = useOrder()

    const [filter, setFilter] = useState('today')

    // Filter orders based on selected time range
    const filteredOrders = useMemo(() => {
        const dateRange = getDateRange(filter);

        if (!dateRange.start) {
            return submittedOrders; // Return all orders for 'all' filter
        }

        return submittedOrders?.filter(order => {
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

                    <FilterRecentOrder setFilter={setFilter} />
                </div>


                {filteredOrders?.length === 0 ? (
                    <div className="text-center py-8">
                        <Icon name="Package" className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                        <p className="text-sm text-gray-500">No orders submitted yet</p>
                        <p className="text-xs text-gray-400 mt-1">Your recent orders will appear here</p>
                    </div>
                ) : (
                    <>
                        <CakeTable data={filteredOrders} isLoading={isLoading}/>
                    </>
                )}

            </div>



        </div>

    )
}

export default RecentOrder



export function CakeSkeleton() {
    return (
        <div className="border border-gray-200 rounded-lg p-3 animate-pulse">
            <div className="flex items-center justify-between">
                <div className="flex items-start space-x-3 flex-1">
                    {/* Icon skeleton */}
                    <div className="p-2 rounded-md border border-gray-100 bg-gray-100">
                        <div className="w-4 h-4 bg-gray-300 rounded" />
                    </div>

                    {/* Content skeleton */}
                    <div className="flex-1 space-y-2">
                        <div className="h-4 bg-gray-200 rounded w-32" />
                        <div className="h-3 bg-gray-100 rounded w-16" />

                        {/* Always show notes skeleton or use index-based logic */}
                        <div className="h-3 bg-gray-100 rounded w-24" />
                    </div>
                </div>

                {/* Status and time skeleton */}
                <div className="flex flex-col items-end space-y-2">
                    <div className="h-6 bg-gray-200 rounded-full w-16" />
                    <div className="h-3 bg-gray-100 rounded w-20" />
                </div>
            </div>
        </div>
    );
}