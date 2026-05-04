# 🍽️ Food Ordering App

A full-stack food ordering application with cart management, user authentication, and order tracking.

---

## 📁 Project Structure

```
├── frontend/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── CardGrid.jsx
│   │   └── Card.jsx
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── CartTable.jsx
│   │   ├── MyOrders.jsx
│   │   ├── Signin.jsx
│   │   └── Signup.jsx
│   └── context/
│       └── contextReducer.jsx
└── backend/
    └── controllers/
        ├── authController.js
        ├── foodController.js
        ├── userController.js
        └── seedController.js
```

---

## 🖥️ Frontend

### Navbar Component

- Uses `useCartState()` to show live cart item count badge
- Shows **My Order** link only if `authToken` exists in `localStorage`
- Auth state controls Sign In/Sign Up vs Sign Out button
- Sign Out clears `authToken` from `localStorage` on click
- Fixed to top with `z-50`, gradient background

### Home Page

- Fetches all foods from `GET /api/foods` on mount via `useEffect`
- **State:** `foodItem[]`, `search` string
- Filters foods client-side: `food.name.toLowerCase().includes(search)`
- Passes `filteredFoods` down to `<CardGrid />`
- Renders: `<Navbar />`, search bar, `<CardGrid />`, `<Footer />`

### CardGrid Component

- Receives `foods` data via props from the Home page
- Groups foods by unique category using `Map` de-duplication
- Renders a section per category with a heading
- Renders a `Card` for each food item (`food._id` as key)
- Shows **"No foods available"** if the array is empty

### Card Component

- Receives a `food` object as a prop
- Extracts pricing from `food.options[0]`
- **State:** `size` (default: first option), `quantity` (default: 1)
- Calculates `totalPrice = quantity × price`
- Dispatches `ADD` action with a `cartItem` payload on button click
- **cartItem contains:** `id`, `name`, `image`, `totalPrice`, `quantity`, `size`
- UI: image, name, description, quantity selector (1–9), size selector, total price, **Add To Cart** button

### CartTable Page

- Reads cart from `useCartState()`, dispatches via `useCartDispatch()`
- `handleRemove(index)` → dispatches `REMOVE` with index
- `handleCheckout()` → `POST /api/foods/order` with `email`, `cartData`, `ordered_date`
  - On success (200): dispatches `CLEAR`, redirects to `/`
- `totalPrice` calculated with `reduce()` over `item.price`
- Checkout button disabled if no `authToken` in `localStorage`
- Shows **"Your cart is empty"** with home button if cart is empty

### MyOrders Page

- Reads `userEmail` from `localStorage`
- `POST /api/foods/myorders` with `{ email }` on mount
- **State:** `orders[]`, `loading`
- Renders each order group by `ordered_date`, then maps `order.items`
- Shows loading state and empty state with home button
- Displays per item: image, name, size, quantity, price

### Signin Page

- **State:** `form { email, password }`
- `POST /api/users/login` on submit
- On success: stores `authToken` and `userEmail` in `localStorage`, redirects to `/`
- Shows alert on invalid credentials

### Signup Page

- **State:** `form { name, email, password, phone, location }`, `errors {}`
- `POST /api/users/register` on submit
- Maps `data.errors[]` → `{ field: message }` for inline field validation
- On success: resets form, redirects to `/signin`

---

## 🛒 Cart Context

### Contexts

| Context               | Purpose                      |
| --------------------- | ---------------------------- |
| `CartStateContext`    | Stores cart items (state)    |
| `CartDispatchContext` | Stores the dispatch function |

### Reducer Actions

| Action    | Behavior                               |
| --------- | -------------------------------------- |
| `ADD`     | Appends `action.payload` to cart array |
| `REMOVE`  | Removes item by index using `splice()` |
| `CLEAR`   | Resets cart to empty array             |
| `default` | Returns current state unchanged        |

### Custom Hooks

- `useCartState()` — access cart data
- `useCartDispatch()` — access dispatch function

---

## ⚙️ Backend

### Auth Controller — `handleLogin`

- Extracts `email` and `password` from `req.body`
- Finds user via `User.findOne()`
- Validates with `bcrypt.compare()`
- Checks `user.isBanned`
- Crete JWT token
- Returns JWT token on success

| Status | Condition                      |
| ------ | ------------------------------ |
| 404    | User not found                 |
| 401    | Wrong password                 |
| 403    | User is banned                 |
| 200    | Login successful + `authToken` |

---

### Food Controller

#### `handleGetFoods`

- Query params: `search`, `page`, `limit`
- Uses regex filter for search
- `populate("category")` → full category object
- Sorted by `createdAt` descending
- Returns: foods, total count, pagination info

#### `handleOrderFoods`

- Body: `email`, `ordered_food`, `ordered_date`
- Creates new order record or `$push` to existing
- Returns `{ success: true }`

#### `handleGetOrderFoods`

- Body: `email`
- Returns order history or empty array

---

### User Controller

#### `handleGetUsers`

- Excludes admins (`isAdmin: { $ne: true }`)
- Regex search by name or email
- Excludes: `password`, `createdAt`, `updatedAt`, `__v`
- Returns: user list, total count, pagination info
- Throws **404** if no users found

#### `handleRegisterUser`

- Checks for existing email with `User.exists()`
- Returns **409** if email already registered
- Returns **201** with new user on success

---

### Seed Controller

#### `seedFoodsAndCategories`

1. Clears existing foods & categories (`deleteMany`)
2. Inserts categories (`insertMany`)
3. Builds `{ categoryName: categoryId }` lookup map
4. Replaces category names with ObjectIds in food data
5. Inserts updated foods

#### `seedUsers`

- Clears existing users
- Inserts predefined user list
- Returns count and inserted data

---

## 🔧 Backend Concepts

| Concept            | Usage                         |
| ------------------ | ----------------------------- |
| MVC Architecture   | Controllers manage all logic  |
| MongoDB + Mongoose | Database operations           |
| JWT                | Secure user sessions          |
| bcrypt             | Password hashing & comparison |
| Pagination         | `limit()` + `skip()`          |
| Regex Search       | Flexible name/email filtering |
| DB Seeding         | Initial data population       |
| Error Middleware   | Centralized error handling    |
