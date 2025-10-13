import { endOfDay, startOfDay, subDays } from "date-fns";


export const getItemIcon = (itemType) => {
    const iconMap = {
      pizza: 'Pizza',
      shawarma: 'Sandwich',
      cake: 'Cake'
    };
    return iconMap?.[itemType] || 'Package';
  };

 export const getItemColor = (itemType) => {
    const colorMap = {
      pizza: 'bg-red-100 text-red-700 border-red-200',
      shawarma: 'bg-yellow-100 text-yellow-700 border-yellow-200',
      cake: 'bg-pink-100 text-pink-700 border-pink-200'
    };
    return colorMap?.[itemType] || 'bg-gray-100 text-gray-700 border-gray-200';
  };

  export const getStatusColor = (status) => {
    const statusMap = {
      submitted: 'bg-blue-100 text-blue-800',
      pending: 'bg-yellow-100 text-yellow-800',
      'in-progress': 'bg-orange-100 text-orange-800',
      done: 'bg-green-100 text-green-800'
    };
    return statusMap?.[status] || 'bg-gray-100 text-gray-800';
  };


  export const truncateWords = (text, wordCount = 3) => {
    if (!text || typeof text !== 'string') return '';
    const words = text.trim().split(/\s+/);
    if (words.length <= wordCount) return text;
    return words.slice(0, wordCount).join(' ') + '...';
  };



  export const getDateRange = (timeFilter) => {
    const now = new Date();
    
    switch (timeFilter) {
        case 'today':
            return {
                start: startOfDay(now),
                end: endOfDay(now),
                label: 'Today'
            };
        case 'yesterday':
            const yesterday = subDays(now, 1);
            return {
                start: startOfDay(yesterday),
                end: endOfDay(yesterday),
                label: 'Yesterday'
            };
            default: // 'all'
                return {
                    start: null,
                    end: null,
                    label: 'All Time'
                };
        }
    };