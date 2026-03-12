import React,{useEffect,useState} from "react";
import {getBooks,updateBook} from "../services/bookService";
import {useParams,Link} from "react-router-dom";

function UpdateBook(){

const {id}=useParams();

const [book,setBook]=useState({
title:"",
author:"",
price:""
});

useEffect(()=>{

getBooks().then(res=>{
const b=res.data.find(x=>x.id==id);
setBook(b);
});

},[id]);

const change=(e)=>{
setBook({...book,[e.target.name]:e.target.value});
}

const submit=()=>{
updateBook(id,book);
}

return(

<div className="container mt-5">

<Link className="btn btn-secondary mb-3" to="/">
Home
</Link>

<div className="card p-4 shadow">

<h3>Update Book</h3>

<input
className="form-control mb-3"
name="title"
value={book.title}
onChange={change}
/>

<input
className="form-control mb-3"
name="author"
value={book.author}
onChange={change}
/>

<input
className="form-control mb-3"
name="price"
value={book.price}
onChange={change}
/>

<button
className="btn btn-primary"
onClick={submit}
>
Update Book
</button>

</div>

</div>

)

}

export default UpdateBook