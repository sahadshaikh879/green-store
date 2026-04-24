# 🌿 GREEN — React Native E-Commerce App

A clean, minimal, and premium React Native e-commerce mini-app built with **Expo**, featuring authentication, a product catalog, and a fully functional cart — all powered by the [DummyJSON API](https://dummyjson.com).

---

## 📱 Screenshots

> _Product List | Product Detail | Cart_

<!-- Add screenshots here once available -->

---

## 🚀 Setup Instructions

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or above)
- [Expo CLI](https://docs.expo.dev/get-started/installation/)
- [Expo Go](https://expo.dev/client) app on your phone (or an Android/iOS emulator)

### Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd <repo-folder>

# 2. Install dependencies
npm install

# 3. Start the development server
npx expo start
```

Then scan the QR code with **Expo Go** (Android) or the **Camera app** (iOS).

### Test Credentials

Use the following credentials to log in (provided by DummyJSON):

| Field    | Value        |
|----------|--------------|
| Username | `emilys`     |
| Password | `emilyspass` |

---

## 🧠 State Management Explanation

This app uses **React Context + useReducer** — the recommended approach from the assignment.

### Why Context + useReducer?

- **No extra dependencies** — It's built into React, keeping the bundle lean.
- **Predictable state** — `useReducer` works like Redux but without the boilerplate. Every state change goes through a clear `action → reducer → new state` flow.
- **Separation of concerns** — Auth and Cart logic are fully isolated in their own contexts.

### Architecture

```
context/
├── AuthContext.tsx      # Manages: token, user, isLoading
│                        # Actions: RESTORE_TOKEN, SIGN_IN, SIGN_OUT
│
└── CartContext.tsx      # Manages: items[], totalAmount
                         # Actions: ADD_TO_CART, REMOVE_FROM_CART,
                         #          UPDATE_QUANTITY, CLEAR_CART, RESTORE_CART
```

### Data Flow

```
User Action → dispatch(action) → Reducer → New State → UI Re-renders
```

- **AuthContext**: On app launch, it checks `AsyncStorage` for a saved token. If found, the user is auto-logged in. On login, the token and user object are saved. On logout, they are cleared.
- **CartContext**: Cart items are persisted to `AsyncStorage` so they survive app restarts. The cart total is re-calculated automatically on every state change.

---

## ⚙️ Tech Stack

| Category         | Technology                          |
|------------------|-------------------------------------|
| Framework        | React Native (Expo SDK 52)          |
| Navigation       | Expo Router (File-based routing)    |
| State Management | React Context + useReducer          |
| HTTP Client      | Axios                               |
| Storage          | AsyncStorage                        |
| UI Components    | React Native Paper                  |
| Icons            | Expo Vector Icons                   |
| Language         | TypeScript                          |

---

## ✅ Features Implemented

### Core Requirements
- [x] Login screen with API authentication (DummyJSON)
- [x] Auto-login if token exists in storage
- [x] Bottom Tab Navigation (Products + Cart)
- [x] Product listing with FlatList (2-column grid)
- [x] Product detail screen with quantity controls
- [x] Add to Cart with quantity selection
- [x] Cart screen with item management (quantity +/-, remove)
- [x] Cart total calculation
- [x] Empty cart state
- [x] Logout (clears auth + cart, redirects to login)

### Bonus Features
- [x] Loading indicators
- [x] Pull-to-refresh on product list
- [x] Swipe-to-delete on cart items
- [x] Image carousel on product detail (shown only for multi-image products)
- [x] Form validation on login
- [x] Snackbar notifications for user feedback
- [x] Category filtering on product list
- [x] Search with debounce
- [x] TypeScript throughout

---

## 🔄 Assumptions & Trade-offs

| Decision | Reason |
|---|---|
| Used **Expo Router** instead of bare React Navigation | Expo Router provides file-based routing which is cleaner and aligns with modern Expo best practices |
| Used **DummyJSON `/auth/login`** for a real API call | Follows the assignment specification exactly |
| Cart is stored locally only | No cart sync API was available; AsyncStorage provides persistence across app restarts |
| App is **locked to Light Mode** | The premium "Botanical" design system was built for light mode; dark mode styling is prepared in the theme but not activated |
| Used **React Native Paper** for some UI elements | Provides accessible, well-tested components (Snackbar, TextInput) while allowing full custom styling |

---

## 📁 Project Structure

```
app/
├── index.tsx               # Root dispatcher (checks auth → redirects)
├── _layout.tsx             # Root layout with all Providers
├── (auth)/login/           # Login screen
├── (tabs)/
│   ├── products/           # Product listing screen
│   └── cart/               # Cart screen
└── products/[id].tsx       # Product detail screen

components/
├── cart/CartItem.tsx       # Cart item with swipe-to-delete
├── home/HomeHeader.tsx     # Header with search and logout
├── product/ProductCard.tsx # Product card for the grid
├── navigation/CustomTabBar # Custom bottom tab bar
└── shared/                 # Reusable components (Loader, Header, SearchBar)

context/
├── AuthContext.tsx          # Authentication state
├── CartContext.tsx          # Cart state
└── SnackbarContext.tsx      # Global notification system

theme/theme.ts              # App color tokens and theme hook
utils/axiosInstance.ts      # Axios with auth interceptors
```
