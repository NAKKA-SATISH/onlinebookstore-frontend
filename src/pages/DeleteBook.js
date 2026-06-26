import React,{useEffect,useState}
from "react";

import {
getBooks,
deleteBook
}
from "../services/bookService";

function DeleteBook(){

const [books,setBooks]=
useState([]);

useEffect(()=>{

loadBooks();

},[]);

const loadBooks=()=>{

getBooks()

.then((res)=>{

setBooks(
res.data
);

})

.catch((err)=>{

console.log(err);

});

};

const removeBook=(id)=>{

deleteBook(id)

.then(()=>{

alert(
"Book Deleted"
);

loadBooks();

})

.catch(()=>{



});

};

return(

<div className="container mt-4">

<h1>

Delete Books

</h1>

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>

<th>Title</th>

<th>Author</th>

<th>Price</th>

<th>Action</th>

</tr>

</thead>

<tbody>

{

books.map((b)=>(

<tr
key={b.id}
>

<td>

{b.id}

</td>

<td>

{b.title}

</td>

<td>

{b.author}

</td>

<td>

₹{b.price}

</td>

<td>

<button

className=
"btn btn-danger"

onClick=
{()=>removeBook(
b.id
)}

>

Delete

</button>

</td>

</tr>

))

}

</tbody>

</table>

</div>

);

}

export default DeleteBook;