import React from "react";
import {BrowserRouter,Routes,Route} from "react-router-dom";

import Navbar from "./components/Navbar";
import BookList from "./pages/BookList";
import AddBook from "./pages/AddBook";
import UpdateBook from "./pages/UpdateBook";
import Cart from "./pages/Cart";
import Orders from "./pages/Orders";

function App(){

return(

<BrowserRouter>

<Navbar/>

<Routes>

<Route path="/" element={<BookList/>}/>
<Route path="/add" element={<AddBook/>}/>
<Route path="/update/:id" element={<UpdateBook/>}/>
<Route path="/cart" element={<Cart/>}/>
<Route path="/orders" element={<Orders/>}/>

</Routes>

</BrowserRouter>

)

}

export default App