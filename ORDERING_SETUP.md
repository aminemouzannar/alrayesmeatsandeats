# First-Party Ordering Setup

The site now has a Supabase-backed order flow scaffold. Until a Supabase project is configured, the menu continues to offer the SMS fallback. Supabase's free tier has usage limits and may change.

## Connect Supabase

1. Create a Supabase project on the free plan and keep its database password private.
2. From the repository folder, link the Supabase CLI and apply the database migration:

   ```powershell
   npx.cmd supabase login
   npx.cmd supabase link --project-ref YOUR_PROJECT_REF
   npx.cmd supabase db push
   ```

3. Deploy the order endpoint:

   ```powershell
   npx.cmd supabase functions deploy place-order
   npx.cmd supabase secrets set ALLOWED_ORIGIN=https://YOUR_GITHUB_USERNAME.github.io
   ```

   Use the website's origin only, with no repository path. For a custom domain, use that domain's origin instead.

4. In Supabase Project Settings > API Keys, copy the project URL and the public `sb_publishable_...` key into `assets/backend-config.js`:

   ```js
   window.AL_RAYES_CONFIG = {
     supabaseUrl: "https://YOUR_PROJECT_REF.supabase.co",
   supabaseAnonKey: "sb_publishable_YOUR_PUBLIC_KEY"
   };
   ```

   A publishable key is intended for browser use and is sent in the `apikey` header. **Never put a `service_role` or `sb_secret_...` key in this file.** The Edge Function uses Supabase's server-side `SUPABASE_SERVICE_ROLE_KEY` environment variable.

## Add Staff Access

1. In Supabase Authentication, create an account for the restaurant staff member and disable public sign-ups.
2. In the SQL Editor, add that account to the staff allowlist, replacing the email:

   ```sql
   insert into public.staff_users (user_id)
   select id from auth.users where email = 'staff@example.com'
   on conflict do nothing;
   ```

3. Publish the site and open `orders.html`. Staff can update order status, print orders, and contact customers through the WhatsApp phone link. US 10-digit numbers are given the +1 country code; other numbers should include their country code. WhatsApp opens a ready-for-pickup message for staff to review and send.
4. In Supabase Authentication > URL Configuration, add the published `orders.html` URL to Redirect URLs (for example, `https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPOSITORY/orders.html`). After publishing the updated page, staff can enter their email and select **Send password reset email**, then follow the new link to set a password. Links sent from the Supabase dashboard use the configured Site URL instead and may not open the password form.

Orders marked **Completed** move to a separate list; staff can change their status to move them back. Staff can permanently delete individual orders from either list after confirmation. **Delete all orders** removes all incoming and completed orders, including orders not displayed, after typing `DELETE` to confirm. Each list shows up to its 100 most recent orders. Apply the latest database migrations with `npx.cmd supabase db push` before using deletion; only staff can delete orders.

Customers can add an optional special note of up to 500 characters, shown on the Order Desk and printed orders. Apply the latest database migrations and redeploy the `place-order` function before publishing the updated pages.

## Printing And Price Notes

The dashboard's **Print order** button opens the computer's normal print dialog. Browsers block silent printing. Automatic printing requires an always-on restaurant computer/tablet connected to a receipt printer and a local print helper; that hardware-specific connector is not included yet.

The website sends item and price estimates from the public menu. The endpoint validates the order shape and quantity but does not charge a card or independently verify every menu price. Staff should confirm the total and pickup time before preparing the order. The endpoint also limits repeated submissions by phone, but a public order form can still attract spam; add stronger anti-bot protection before wide public promotion.