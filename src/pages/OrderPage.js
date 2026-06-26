import React,
{
useState
}
from "react";

import Navbar
from "../components/Navbar";

import {
useNavigate
}
from "react-router-dom";

function OrderPage(){

const navigate=
useNavigate();

const user=

localStorage.getItem(
"currentUser"
);

const savedAddress=

localStorage.getItem(

`address_${user}`

);

const [payment,setPayment]=
useState("cod");

const cart=

JSON.parse(

localStorage.getItem(

`cart_${user}`

)

)||[];

const total=

cart.reduce(

(sum,b)=>

sum+
b.price,

0

);

const placeOrder=()=>{

const orders=

JSON.parse(

localStorage.getItem(

`orders_${user}`

)

)||[];

orders.push({

items:
cart,

address:
savedAddress,

payment,

total

});

localStorage.setItem(

`orders_${user}`,

JSON.stringify(
orders
)

);

if(payment==="net"){

navigate(
"/payment"
);

}

else{

navigate(
"/orders"
);

}

};

return(

<>

<Navbar/>

<div
className=
"container mt-5"
>

<h1>

Order

</h1>

<br/>

<h3>

Delivery Address

</h3>

<div
className=
"card p-3"
>

{

savedAddress

||

"No Saved Address"

}

</div>

<br/>

<select

className=
"form-select"

onChange=
{(e)=>

setPayment(
e.target.value
)

}

>

<option value="cod">

Cash On Delivery

</option>

<option value="net">

Net Banking

</option>

</select>

<br/>

<h2>

₹ {total}

</h2>

<button

className=
"btn btn-success"

onClick=
{placeOrder}

>

Order Now

</button>

</div>

</>

);

}

export default OrderPage;