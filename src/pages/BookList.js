import React,{useEffect,useState} from "react";
import {getBooks,deleteBook} from "../services/bookService";
import {useNavigate} from "react-router-dom";

function BookList(){

const [books,setBooks]=useState([]);
const navigate = useNavigate();

useEffect(()=>{
loadBooks();
},[]);

const loadBooks=()=>{
getBooks().then(res=>setBooks(res.data));
}

const addToCart = (book) => {

let cart = JSON.parse(localStorage.getItem("cart")) || [];

cart.push(book);

localStorage.setItem("cart", JSON.stringify(cart));

navigate("/cart");

};

return(

<div className="container mt-4">

<h2>Book List</h2>

<table className="table table-bordered">

<thead>
<tr>
<th>Title</th>
<th>Author</th>
<th>Price</th>
<th>Actions</th>
</tr>
</thead>

<tbody>

{books.map(b=>(

<tr key={b.id}>

<td>{b.title}</td>
<td>{b.author}</td>
<td>{b.price}</td>

<td>

<button
className="btn btn-primary me-2"
onClick={() => addToCart(b)}
>
Add To Cart
</button>

<button
className="btn btn-danger"
onClick={()=>deleteBook(b.id).then(loadBooks)}
>
Delete
</button>

</td>

</tr>

))}

</tbody>

</table>

</div>

)

}

export default BookList;