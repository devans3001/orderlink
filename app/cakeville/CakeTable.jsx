

import { ScrollArea } from '@/components/ui/scroll-area'
import { getItemColor, getItemIcon, getStatusColor, truncateWords } from '@/lib/helper'
import { formatDistanceToNow } from 'date-fns'
import React from 'react'
import { CakeSkeleton } from './RecentOrder'
import Icon from '@/components/AppIcon'

function CakeTable({ data,isLoading }) {
    return (
        <ScrollArea className={`h-[425px] p-4`}>
            <div className="space-y-3">
                {isLoading ? (
                    [...Array(5)].map((_, index) => (
                        <CakeSkeleton key={index} />
                    ))
                ) : (
                    data?.map((order) => (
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
                    )))}
            </div>
        </ScrollArea>
    )
}

export default CakeTable