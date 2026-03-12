import React, { useState } from "react";
import { addBook } from "../services/bookService";
import { Link } from "react-router-dom";

function AddBook() {
  const [book, setBook] = useState({
    title: "",
    author: "",
    price: ""
  });

  const [msg, setMsg] = useState("");

  const change = (e) => {
    setBook({ ...book, [e.target.name]: e.target.value });
  };

const submit = () => {
  addBook(book)
    .then(() => {
      alert("Book Added Successfully");
    })
    .catch((error) => {
      console.log(error);
      alert("Error adding book");
    });
};

  return (
    <div className="container mt-5">
      <Link className="btn btn-secondary mb-3" to="/">
        Home
      </Link>

      <div className="card p-4 shadow">
        <h3>Add Book</h3>

        {msg && <div className="alert alert-success">{msg}</div>}

        <input
          className="form-control mb-3"
          name="title"
          placeholder="Title"
          value={book.title}
          onChange={change}
        />

        <input
          className="form-control mb-3"
          name="author"
          placeholder="Author"
          value={book.author}
          onChange={change}
        />

        <input
          className="form-control mb-3"
          name="price"
          placeholder="Price"
          value={book.price}
          onChange={change}
        />

        <button
          className="btn btn-primary"
          onClick={submit}
        >
          Add Book
        </button>
      </div>
    </div>
  );
}

export default AddBook;