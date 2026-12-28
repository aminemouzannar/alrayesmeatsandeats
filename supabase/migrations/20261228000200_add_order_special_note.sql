alter table public.orders
  add column if not exists special_note text
  check (char_length(special_note) <= 500);
