# Cratevo Marketplace Website — Preview Build

This ZIP contains 40 separate HTML page templates with shared styling and navigation.

## Open locally
Open `index.html` in a browser.

## Important limitations
This is a front-end scaffold, not a production marketplace. Firebase authentication/database, role permissions, live OpenAI API, payment processing, payouts, live tracking, notifications, maps, real uploads and AI moderation are not connected. The assistant uses a demo response. Never place API keys or payment secrets in browser JavaScript.

## Recommended next steps
1. Configure Firebase Authentication and Firestore security rules.
2. Add secure backend functions for OpenAI and payment webhooks.
3. Connect product, seller, branch, order and subscription records.
4. Test buyer, seller and admin permissions separately.
5. Deploy to Netlify only after testing.

## Included pages
- `index.html` — Home (Public marketplace)
- `marketplace.html` — Marketplace (Public marketplace)
- `search.html` — Search (Public marketplace)
- `categories.html` — Categories (Public marketplace)
- `product.html` — Product details (Public marketplace)
- `shops.html` — Seller shops (Public marketplace)
- `about.html` — About Cratevo (Public marketplace)
- `contact.html` — Contact (Public marketplace)
- `help.html` — Help centre (Public marketplace)
- `login.html` — Login (Authentication)
- `register.html` — Register (Authentication)
- `customer-dashboard.html` — Customer dashboard (Customer area)
- `customer-orders.html` — My orders (Customer area)
- `tracking.html` — Order tracking (Customer area)
- `wishlist.html` — Wishlist (Customer area)
- `followed-shops.html` — Followed shops (Customer area)
- `customer-messages.html` — Messages (Customer area)
- `notifications.html` — Notifications (Customer area)
- `membership.html` — Membership (Customer area)
- `account-settings.html` — Account settings (Customer area)
- `seller-dashboard.html` — Seller dashboard (Seller area)
- `seller-products.html` — Products (Seller area)
- `seller-product-editor.html` — Add / edit product (Seller area)
- `seller-orders.html` — Seller orders (Seller area)
- `seller-messages.html` — Seller messages (Seller area)
- `seller-reviews.html` — Reviews (Seller area)
- `seller-analytics.html` — Analytics (Seller area)
- `seller-branches.html` — Branches (Seller area)
- `seller-subscription.html` — Subscription (Seller area)
- `seller-advertising.html` — Advertising (Seller area)
- `admin-dashboard.html` — Admin dashboard (Admin area)
- `admin-users.html` — Users (Admin area)
- `admin-verification.html` — Seller verification (Admin area)
- `admin-moderation.html` — Product moderation (Admin area)
- `admin-orders-reports.html` — Orders and reports (Admin area)
- `admin-commissions.html` — Commissions (Admin area)
- `admin-subscriptions.html` — Subscriptions (Admin area)
- `admin-advertising.html` — Advertising (Admin area)
- `admin-analytics.html` — Analytics (Admin area)
- `assistant.html` — Cratevo Assistant (AI)