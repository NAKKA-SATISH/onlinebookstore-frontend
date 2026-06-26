import React from "react";
import { useNavigate } from "react-router-dom";

import Navbar from "../components/Navbar";
import "./Home.css";

function Home() {

    const navigate = useNavigate();

    const openCategory = (category) => {
        navigate(`/books/${category}`);
    };

    return (

        <>

            <Navbar />

            {/* HERO SECTION */}

            <div className="hero">

                <h1>
                    BookNest
                </h1>

                <h2>
                    Open A Book, Open A New World
                </h2>

                <p>
                    "A reader lives a thousand lives before he dies.
                    The man who never reads lives only one."
                </p>

            </div>


            {/* CATEGORY SECTION */}

            <div className="section">

                <h1>
                    Explore Categories
                </h1>

                <div className="categories">

                    <div
                        onClick={() =>
                            openCategory("Kids")
                        }
                    >
                        🧸
                        <h3>Kids</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Poetry")
                        }
                    >
                        📝
                        <h3>Poetry</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Stories")
                        }
                    >
                        📖
                        <h3>Stories</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Thriller")
                        }
                    >
                        🔪
                        <h3>Thriller</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Horror")
                        }
                    >
                        👻
                        <h3>Horror</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Fantasy")
                        }
                    >
                        🧙
                        <h3>Fantasy</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Mystery")
                        }
                    >
                        🕵️
                        <h3>Mystery</h3>
                    </div>


                    <div
                        onClick={() =>
                            openCategory("Adventure")
                        }
                    >
                        🧭
                        <h3>Adventure</h3>
                    </div>

                </div>

            </div>


            {/* INTEREST SECTION */}

            <div className="section">

                <h1>
                    Reading Corner
                </h1>

                <div className="info">

                    <div>

                        <h2>
                            📚 Books
                        </h2>

                        <p>
                            Books create imagination,
                            increase knowledge and
                            bring ideas to life.
                        </p>

                    </div>


                    <div>

                        <h2>
                            📝 Poetry
                        </h2>

                        <p>
                            Poetry turns emotions
                            into timeless words.
                        </p>

                    </div>


                    <div>

                        <h2>
                            📖 Stories
                        </h2>

                        <p>
                            Stories create memories
                            that stay forever.
                        </p>

                    </div>

                </div>

            </div>


            {/* QUOTE */}

            <div className="quote">

                <h1>
                    Quote Of The Day
                </h1>

                <h2>
                    "There is no friend
                    as loyal as a book."
                </h2>

                <p>
                    — Ernest Hemingway
                </p>

            </div>

        </>

    );

}

export default Home;