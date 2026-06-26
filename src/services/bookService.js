import axios from "axios";

const URL =
"http://localhost:8080/books";

export const getBooks =
()=>
axios.get(URL);

export const addBook =
(book)=>
axios.post(
URL,
book
);

export const updateBook=
(id,book)=>
axios.put(
`http://localhost:8080/books/${id}`,
book
);

export const deleteBook =
(id)=>
axios.delete(
`${URL}/${id}`
);