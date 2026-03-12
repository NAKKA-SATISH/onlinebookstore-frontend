import React from "react";
import { Link } from "react-router-dom";

function Navbar(){

return(

<nav className="navbar navbar-dark bg-dark navbar-expand-lg">

<div className="container">

<Link className="navbar-brand" to="/">
Book Store
</Link>

<div>

<Link className="btn btn-outline-light me-2" to="/">
Books
</Link>

<Link className="btn btn-success me-2" to="/add">
Add Book
</Link>

<Link className="btn btn-warning" to="/cart">
Cart
</Link>

</div>

</div>

</nav>

)

}

export default Navbar;