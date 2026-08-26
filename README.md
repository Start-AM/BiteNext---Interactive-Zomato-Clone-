# BiteNext - Interactive Zomato Clone 🍔🥂🛵

A beautiful, premium, and fully interactive frontend clone of Zomato built with **HTML5, CSS3, and Vanilla JavaScript**.

This project features dynamic data loading, live search autocomplete, advanced filtering, table reservations, and a fully functional shopping cart with a simulated order tracking checkout pipeline.

---

## 🌟 Key Features

*   **Premium Glassmorphism Design**: Rich, modern UI inspired by Zomato with smooth transitions, custom micro-animations, and full mobile responsiveness.
*   **Centralized Datastore (`js/data.js`)**: Powers the website with 20+ restaurants, 100+ menu items, user reviews, photo galleries, city listings, and collections.
*   **Dynamic Restaurant Details**: Clicking any restaurant opens a tailored page (`restaurant-detail.html?id=X`) that dynamically renders its specific menu items, ratings, categories, reviews, and photos.
*   **Interactive Search Results**: Real-time keyword search across restaurants, cuisines, and dishes with sidebar filtering (cost range, ratings, veg-only).
*   **Persisted Cart Manager**: Global cart updates, item counters on menus, floating cart status bar, and local storage state persistence.
*   **Simulated Order Tracking**: Checkout flow supporting promo coupons (`BITENEXT20`, `FIRSTORDER`, `FREEDEL`), tipping, address selection, and a live step-by-step progress tracking simulator (`Preparing` ➔ `On the Way` ➔ `Delivered`).
*   **Table Reservation Wizard**: Fully functional booking widget on the dining and restaurant detail page with custom date, time slots, and guest selectors.
*   **User Session State**: Dynamic profile dropdown displaying user details managed in local storage.

---

## 🛠️ Technology Stack

*   **Structure**: Semantic HTML5
*   **Styling**: Custom Vanilla CSS3 (Custom properties, grid systems, flexbox, keyframe animations)
*   **Logic**: Vanilla JavaScript ES6 (Modular patterns, DOM manipulators, local storage API)

---

## 🗺️ Sitemap Directory

1.  **Homepage** (`index.html`) - Hero search bar, location picker, collections, category links, and popular cities.
2.  **Restaurants** (`restaurants.html`) - Interactive filters, list/grid toggles, and sorting options.
3.  **Restaurant Detail** (`restaurant-detail.html`) - Tabbed view for menu ordering, overview reviews, and photo gallery.
4.  **Order Online** (`order.html`) - Sidebar category navigator with live food search.
5.  **Dining Out** (`dining.html`) - Table booking system and dine-out spots.
6.  **Search Results** (`search.html`) - Multi-criteria search matches.
7.  **Cart & Checkout** (`cart.html`) - Item adjustments, address, billing, and simulated tracking dashboard.
8.  **User Profile** (`profile.html`) - Edit details, settings toggles, order history, and saved addresses.
9.  **Login** (`login.html`) & **Register** (`register.html`) - Authentication screens with OTP/Social login simulators.
10. **Help & Support** (`contact.html`) - FAQ accordions and helpline ticketing forms.
11. **Sitemap Directory** (`sitemap.html`) - Central directory listing for all pages.

---

## 🚀 How to Run Locally

Since this is a client-side frontend project, you don't need any complex build configurations.

1. Clone this repository:
   ```bash
   git clone <your-repository-url>
   ```
   
2. Navigate to the project folder:
   ```bash
   cd Clone_Zomato
   ```
   
3. Open `index.html` directly in any web browser, or run a local HTTP server:
   *   **Python**: `python -m http.server 8000` (Open `http://localhost:8000`)
   *   **Node.js**: `npx http-server -p 8000`
