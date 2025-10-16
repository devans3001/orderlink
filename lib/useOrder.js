import { addOrder, getOrders, updateOrder } from "./apiOrder";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export function useOrder() {

    const { isLoading, data, error, isError } = useQuery({
        queryKey: ["order"],
        queryFn: () => getOrders(),
    });
    return { data, isLoading, error, isError };
}


export function useAddOrder() {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: (order)=>addOrder(order),
      onSuccess: () => {
        // ✅ Invalidate and refetch order list or cache updates
        queryClient.invalidateQueries({ queryKey: ["order"] });
      },
    });
  }

export function useUpdateOrder() {
    const queryClient = useQueryClient();
  
    return useMutation({
      mutationFn: (id)=>updateOrder(id),
      onSuccess: () => {
        // ✅ Invalidate and refetch order list or cache updates
        queryClient.invalidateQueries({ queryKey: ["order"] });
      },
    });
  }