

import React,{useEffect,useState}
from "react";

import {
getBooks
}
from "../services/bookService";

import {
useNavigate
}
from "react-router-dom";

function AdminBooks(){

const [books,setBooks]=
useState([]);

const navigate=
useNavigate();

useEffect(()=>{

getBooks()

.then((res)=>{

setBooks(
res.data
);

});

},[]);

return(

<div className="container mt-4">

<div
className=
"d-flex justify-content-between"
>

<h1>

📚 Admin Books

</h1>

<button

className=
"btn btn-dark"

onClick=
{()=>

navigate(
"/admin"
)

}

>

👑 Dashboard

</button>

</div>

<div
className="row mt-4"
>

{

books.map((b)=>(

<div
className="col-md-3"
key={b.id}
>

<div
className=
"card mb-4 shadow"
>

<img

src={b.image}

alt="book"

style={{

height:"300px",

objectFit:
"cover"

}}

/>

<div
className=
"card-body"
>

<h5>

{b.title}

</h5>

<p>

{b.author}

</p>

<h4>

₹{b.price}

</h4>

</div>

</div>

</div>

))

}

</div>

</div>

);

}

export default AdminBooks;