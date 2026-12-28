import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const allowedOrigin = Deno.env.get("ALLOWED_ORIGIN") || "*";
const corsHeaders = {
  "Access-Control-Allow-Origin": allowedOrigin,
  "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Content-Type": "application/json"
};

function respond(status: number, body: Record<string, unknown>) {
  return new Response(JSON.stringify(body), { status, headers: corsHeaders });
}

Deno.serve(async (request) => {
  if (request.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (request.method !== "POST") return respond(405, { error: "Method not allowed." });

  let body: Record<string, unknown>;
  try {
    const parsedBody: unknown = await request.json();
    if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
      return respond(400, { error: "Invalid order request." });
    }
    body = parsedBody as Record<string, unknown>;
  } catch {
    return respond(400, { error: "Invalid order request." });
  }

  if (typeof body.website === "string" && body.website.trim()) {
    return respond(400, { error: "Invalid order request." });
  }

  const customerName = typeof body.customerName === "string" ? body.customerName.trim() : "";
  const customerPhone = typeof body.customerPhone === "string" ? body.customerPhone.trim() : "";
  if (body.specialNote !== undefined && typeof body.specialNote !== "string") {
    return respond(400, { error: "Special note must be text." });
  }
  const specialNote = typeof body.specialNote === "string" ? body.specialNote.trim() : "";
  const rawItems = Array.isArray(body.items) ? body.items : [];

  if (customerName.length < 1 || customerName.length > 80) {
    return respond(400, { error: "Enter a name up to 80 characters." });
  }
  if (!/^[+0-9()\-\s]{7,25}$/.test(customerPhone)) {
    return respond(400, { error: "Enter a valid phone number." });
  }
  if (specialNote.length > 500) return respond(400, { error: "Special note must be 500 characters or fewer." });
  if (rawItems.length < 1 || rawItems.length > 100) {
    return respond(400, { error: "Choose between 1 and 100 menu options." });
  }

  const items = [];
  let subtotalCents = 0;
  let containsUnpricedItems = false;

  for (const rawItem of rawItems) {
    if (!rawItem || typeof rawItem !== "object") return respond(400, { error: "Invalid menu item." });
    const item = rawItem as Record<string, unknown>;
    const category = typeof item.category === "string" ? item.category.trim() : "";
    const name = typeof item.name === "string" ? item.name.trim() : "";
    const option = typeof item.option === "string" ? item.option.trim() : "";
    const quantity = Number(item.quantity);
    const unitPriceCents = item.unit_price_cents === null ? null : Number(item.unit_price_cents);

    if (!category || category.length > 80 || !name || name.length > 120 || !option || option.length > 80) {
      return respond(400, { error: "Invalid menu item details." });
    }
    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 50) {
      return respond(400, { error: "Each quantity must be between 1 and 50." });
    }
    if (unitPriceCents !== null && (!Number.isInteger(unitPriceCents) || unitPriceCents < 0 || unitPriceCents > 100000)) {
      return respond(400, { error: "Invalid menu price." });
    }

    if (unitPriceCents === null) containsUnpricedItems = true;
    else subtotalCents += unitPriceCents * quantity;
    items.push({ category, name, option, quantity, unit_price_cents: unitPriceCents });
  }

  if (subtotalCents > 10000000) return respond(400, { error: "Order total is over the allowed limit." });

  const supabaseUrl = Deno.env.get("SUPABASE_URL");
  const serviceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!supabaseUrl || !serviceRoleKey) return respond(500, { error: "Order service is not configured." });

  const supabase = createClient(supabaseUrl, serviceRoleKey, {
    auth: { autoRefreshToken: false, persistSession: false }
  });

  const since = new Date(Date.now() - 60 * 60 * 1000).toISOString();
  const { count, error: countError } = await supabase
    .from("orders")
    .select("id", { count: "exact", head: true })
    .eq("customer_phone", customerPhone)
    .gte("created_at", since);

  if (countError) return respond(500, { error: "Could not check recent orders." });
  if ((count || 0) >= 5) return respond(429, { error: "Too many recent orders. Please call the restaurant." });

  const { data, error } = await supabase
    .from("orders")
    .insert({
      customer_name: customerName,
      customer_phone: customerPhone,
      special_note: specialNote || null,
      items,
      estimated_subtotal_cents: subtotalCents,
      contains_unpriced_items: containsUnpricedItems
    })
    .select("id, created_at, status")
    .single();

  if (error) return respond(500, { error: "Could not save your order. Please try again or call the restaurant." });
  return respond(201, { orderId: data.id, createdAt: data.created_at, status: data.status, specialNoteSaved: true });
});