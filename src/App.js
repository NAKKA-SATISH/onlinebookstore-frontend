import React from "react";

import {
BrowserRouter,
Routes,
Route
}
from "react-router-dom";

/* User Pages */
import Profile from "./pages/Profile";

import Signup from "./pages/Signup";

import Login from "./pages/Login";

import Home from "./pages/Home";

import BookList from "./pages/BookList";

import Cart from "./pages/Cart";

import OrderPage from "./pages/OrderPage";

import Payment from "./pages/Payment";

import Orders from "./pages/Orders";

/* Admin Pages */

import AdminLogin from "./pages/AdminLogin";

import AdminDashboard from "./pages/AdminDashboard";

import AddBook from "./pages/AddBook";

import UpdateBook from "./pages/UpdateBook";

import DeleteBook from "./pages/DeleteBook";

import AdminBooks from "./pages/AdminBooks";

function App() {

return (

<BrowserRouter>

<Routes>

{/* ---------- USER ---------- */}

<Route
path="/"
element={<Signup/>}
/>

<Route
path="/login"
element={<Login/>}
/>

<Route
path="/home"
element={<Home/>}
/>

<Route
path="/profile"
element={<Profile/>}
/>

<Route
path="/books/:category"
element={<BookList/>}
/>

<Route
path="/books"
element={<BookList/>}
/>

<Route
path="/cart"
element={<Cart/>}
/>

<Route
path="/order"
element={<OrderPage/>}
/>

<Route
path="/payment"
element={<Payment/>}
/>

<Route
path="/orders"
element={<Orders/>}
/>

{/* ---------- ADMIN ---------- */}

<Route
path="/admin/login"
element={<AdminLogin/>}
/>

<Route
path="/admin"
element={<AdminDashboard/>}
/>

<Route
path="/admin/add"
element={<AddBook/>}
/>

<Route
path="/admin/update"
element={<UpdateBook/>}
/>

<Route
path="/admin/delete"
element={<DeleteBook/>}
/>

<Route
path="/admin/books"
element={<AdminBooks/>}
/>

</Routes>

</BrowserRouter>

);

}

export default App;