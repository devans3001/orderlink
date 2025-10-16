

// app/providers.js
'use client';

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

export function Providers({ children }) {
const queryClient = new QueryClient({
defaultOptions: {
  queries: {
    staleTime: 60 * 1000,       // ✅ Keep data fresh for 1 min
    refetchOnWindowFocus: true, // 🪟 Don't refetch when window gains focus
    refetchOnMount: true,      // ⛰ Don't refetch on mount (if cached)
  }
}
});

return (

<QueryClientProvider client={queryClient}>
{children}
<ReactQueryDevtools initialIsOpen={false} />
</QueryClientProvider>
); }