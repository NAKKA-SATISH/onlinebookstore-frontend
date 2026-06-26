import React,{useEffect,useState}
from "react";

import {
getBooks,
updateBook
}
from "../services/bookService";

import {
useNavigate
}
from "react-router-dom";

function UpdateBook(){

const [books,setBooks]=
useState([]);

const [selectedId,setSelectedId]=
useState("");

const [book,setBook]=
useState({

title:"",
author:"",
price:"",
image:""

});

const navigate=
useNavigate();

useEffect(()=>{

loadBooks();

},[]);

const loadBooks=()=>{

getBooks()

.then((res)=>{

setBooks(
res.data
);

});

};

const selectBook=(id)=>{

setSelectedId(id);

const selected=

books.find(
b=>
b.id==
id
);

if(selected){

setBook(
selected
);

}

};

const change=(e)=>{

setBook({

...book,

[e.target.name]:
e.target.value

});

};

const save=()=>{

if(!selectedId){

return;

}

updateBook(
selectedId,
book
)

.then(()=>{

navigate(
"/admin"
);

})

.catch((err)=>{

console.log(err);

});

};

return(

<div className="container mt-5">

<div
className=
"d-flex justify-content-between"
>

<h1>

Update Book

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

🏠 Home

</button>

</div>

<br/>

<select

className=
"form-control"

onChange=
{(e)=>

selectBook(
e.target.value
)

}

>

<option>

Select Book

</option>

{

books.map((b)=>(

<option

key={b.id}

value={b.id}

>

{b.title}

</option>

))

}

</select>

<br/>

<input

className=
"form-control mb-3"

name="title"

value={book.title}

placeholder="Title"

onChange={change}

/>

<input

className=
"form-control mb-3"

name="author"

value={book.author}

placeholder="Author"

onChange={change}

/>

<input

className=
"form-control mb-3"

name="price"

value={book.price}

placeholder="Price"

onChange={change}

/>

<input

className=
"form-control mb-3"

name="image"

value={book.image}

placeholder="Image URL"

onChange={change}

/>

{

book.image &&

<img

src={book.image}

alt="preview"

height="250"

/>

}

<br/><br/>

<button

className=
"btn btn-warning"

onClick=
{save}

>

Update Book

</button>

</div>

);

}

export default UpdateBook;