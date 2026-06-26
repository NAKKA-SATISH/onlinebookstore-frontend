import React, { useState } from "react";

import {
addBook
}
from "../services/bookService";

import {
useNavigate
}
from "react-router-dom";

function AddBook(){

const navigate=
useNavigate();

const [book,setBook]=
useState({

title:"",

author:"",

price:"",

image:"",

category:""

});

const handleChange=(e)=>{

setBook({

...book,

[e.target.name]:
e.target.value

});

};

const saveBook=()=>{

addBook(book)

.then(()=>{

navigate(
"/admin"
);

})

.catch((err)=>{

console.log(
err
);

});

};

return(

<div
className=
"container mt-5"
>

<h1>

➕ Add Book

</h1>

<br/>

<input

className=
"form-control mb-3"

placeholder=
"Book Title"

name=
"title"

value=
{book.title}

onChange=
{handleChange}

/>

<input

className=
"form-control mb-3"

placeholder=
"Author"

name=
"author"

value=
{book.author}

onChange=
{handleChange}

/>

<input

className=
"form-control mb-3"

placeholder=
"Price"

name=
"price"

value=
{book.price}

onChange=
{handleChange}

/>

<input

className=
"form-control mb-3"

placeholder=
"Image URL"

name=
"image"

value=
{book.image}

onChange=
{handleChange}

/>

<select

className=
"form-select mb-3"

name=
"category"

value=
{book.category}

onChange=
{handleChange}

>

<option value="">

Select Category

</option>

<option value="Kids">

Kids

</option>

<option value="Poetry">

Poetry

</option>

<option value="Stories">

Stories

</option>

<option value="Java">

Java

</option>

<option value="React">

React

</option>

<option value="Technology">

Technology

</option>

</select>

<button

className=
"btn btn-success"

onClick=
{saveBook}

>

Add Book

</button>

</div>

);

}

export default AddBook;