import React, { useState } from "react";

import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";

function Cart() {

    const navigate = useNavigate();

    const user =
        localStorage.getItem("currentUser");

    const [cart, setCart] =
        useState(

            JSON.parse(

                localStorage.getItem(
                    `cart_${user}`
                )

            ) || []

        );

    const removeBook = (index) => {

        const updated =
            [...cart];

        updated.splice(
            index,
            1
        );

        setCart(updated);

        localStorage.setItem(

            `cart_${user}`,

            JSON.stringify(
                updated
            )

        );

    };

    const total =

        cart.reduce(

            (sum, book) =>

                sum +
                book.price,

            0

        );

    return (

        <>

            <Navbar />

            <div className="container mt-5">

                <h1>

                    🛒 My Cart

                </h1>

                <br />

                {

                    cart.length === 0

                    ?

                    <h3>

                        Cart Is Empty

                    </h3>

                    :

                    <>

                        {

                            cart.map(

                                (
                                    book,
                                    index
                                ) => (

                                    <div
                                        key={index}
                                        className="card p-3 mb-3"
                                    >

                                        <div
                                            className="row"
                                        >

                                            <div className="col-3">

                                                <img
                                                    src={book.image}
                                                    alt=""
                                                    width="150"
                                                />

                                            </div>

                                            <div className="col-6">

                                                <h3>

                                                    {book.title}

                                                </h3>

                                                <p>

                                                    {book.author}

                                                </p>

                                                <h2>

                                                    ₹ {book.price}

                                                </h2>

                                            </div>

                                            <div className="col-3">

                                                <button

                                                    className="btn btn-danger"

                                                    onClick={() =>
                                                        removeBook(index)
                                                    }

                                                >

                                                    Remove

                                                </button>

                                            </div>

                                        </div>

                                    </div>

                                )

                            )

                        }

                        <h2>

                            Total :
                            ₹ {total}

                        </h2>

                        <button

                            className="btn btn-success"

                            onClick={() =>
                                navigate("/order")
                            }

                        >

                            Order Now

                        </button>

                    </>

                }

            </div>

        </>

    );

}

export default Cart;