

import { toast } from "sonner";
import {supabase} from "./supabase";


export async function getOrders() {
  const { data, error } = await supabase.from("order_table").select("*");
  if (error) throw new Error("Failed to fetch orders");

  return data;
}


export async function addOrder(order) {

    console.log(order,"order3jbjnjr33")
    const { data, error } = await supabase
    .from('order_table')
    .insert([order]).select();

    if (error) throw new Error("Failed to add order");
    return data;
}

export async function updateOrder(id) {
    const { data, error } = await supabase
  .from('order_table')
  .update({status:"done"})
  .eq('id', id)
  .select()
  .single()

    if (error) throw new Error("Failed to update order");
    return data;
}
