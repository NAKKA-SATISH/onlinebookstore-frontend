import React, {
    useEffect,
    useState
}
from "react";

import {
    useParams,
    useNavigate
}
from "react-router-dom";

import {
    getBooks
}
from "../services/bookService";

import Navbar
from "../components/Navbar";

function BookList() {

    const [books, setBooks] =
        useState([]);

    const navigate =
        useNavigate();

    const {
        category
    } =
    useParams();



    useEffect(() => {

        getBooks()

            .then((res) => {

                let allBooks =
                    res.data;

                if (category) {

                    allBooks =
                        allBooks.filter(

                            (book) =>

                                book.category
                                ?.toLowerCase()

                                ===

                                category
                                ?.toLowerCase()

                        );

                }

                setBooks(
                    allBooks
                );

            })

            .catch((err) => {

                console.log(
                    err
                );

            });

    }, [category]);



    const addToCart = (book) => {

        const user =

            localStorage.getItem(
                "currentUser"
            );

        const key =
            `cart_${user}`;

        let cart =

            JSON.parse(

                localStorage.getItem(
                    key
                )

            ) || [];

        cart.push(
            book
        );

        localStorage.setItem(

            key,

            JSON.stringify(
                cart
            )

        );

        navigate(
            "/cart"
        );

    };



    return (

        <>

            <Navbar />

            <div className="container mt-5">

                <h1 className="mb-4">

                    {

                        category

                        ?

                        `${category} Books`

                        :

                        "📚 All Books"

                    }

                </h1>

                {

                    books.length === 0

                    ?

                    <h3>

                        No Books Available

                    </h3>

                    :

                    <div className="row">

                        {

                            books.map((b) => (

                                <div
                                    key={b.id}
                                    className="col-md-3"
                                >

                                    <div
                                        className="card shadow mb-4"
                                    >

                                        <img

                                            src={b.image}

                                            alt="book"

                                            height="300"

                                            className="card-img-top"

                                        />

                                        <div
                                            className="card-body text-center"
                                        >

                                            <h5>

                                                {b.title}

                                            </h5>

                                            <p>

                                                {b.author}

                                            </p>

                                            <p>

                                                {b.category}

                                            </p>

                                            <h4>

                                                ₹ {b.price}

                                            </h4>

                                            <button

                                                className=
                                                "btn btn-primary btn-sm"

                                                onClick={() =>
                                                    addToCart(b)
                                                }

                                            >

                                                Add To Cart

                                            </button>

                                        </div>

                                    </div>

                                </div>

                            ))

                        }

                    </div>

                }

            </div>

        </>

    );

}

export default BookList;