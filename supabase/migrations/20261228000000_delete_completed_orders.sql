grant delete on public.orders to authenticated;

drop policy if exists "Order staff can delete completed orders" on public.orders;
create policy "Order staff can delete completed orders"
  on public.orders for delete
  to authenticated
  using (public.is_order_staff() and status = 'completed');
