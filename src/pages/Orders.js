import React from "react";

import Navbar
from "../components/Navbar";

import "./Orders.css";

function Orders(){

const user=

localStorage.getItem(
"currentUser"
);

const orders=

JSON.parse(

localStorage.getItem(

`orders_${user}`

)

)||[];

return(

<>

<Navbar/>

<div
className="orders-page"
>

<h1
className="title"
>

📦 My Orders

</h1>

{

orders.length===0

?

<div
className="empty"
>

<h2>

No Orders Yet

</h2>

<p>

Start exploring books 📚

</p>

</div>

:

<div
className="orders-grid"
>

{

orders.map(

(
order,
index
)=>(

<div

key={index}

className=
"order-card"

>

<h3>

Order
#{index+1}

</h3>

<p>

📍

{order.address}

</p>

<p>

💳

{

order.payment

||

"COD"

}

</p>

<p>

💰 ₹

{

order.total

}

</p>

<p>

📚

{

order.items.length

}

Books

</p>

<div
className=
"book-list"
>

{

order.items.map(

(
book,
i
)=>(

<div

key={i}

className=
"book"

>

<img

src=
{book.image}

alt=""

/>

<div>

<h5>

{book.title}

</h5>

<p>

₹

{book.price}

</p>

</div>

</div>

)

)

}

</div>

</div>

)

)

}

</div>

}

</div>

</>

);

}

export default Orders;