import React from "react";

import {
Link,
useNavigate
}
from "react-router-dom";

import "./Navbar.css";

function Navbar(){

const navigate=
useNavigate();

return(

<nav className="navbar">

<div
className="logo"
onClick={()=>
navigate("/home")
}
>

BookNest

</div>

<div
className="menu"
>

<Link to="/home">

Home

</Link>

<Link
to="/books"
>

Books

</Link>

<Link to="/cart">

Cart

</Link>

<Link to="/orders">

Orders

</Link>

<Link to="/profile">

👤 Profile

</Link>

</div>

</nav>

);

}

export default Navbar;