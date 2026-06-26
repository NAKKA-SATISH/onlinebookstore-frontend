import { useNavigate }
from "react-router-dom";

function Payment(){

const navigate=
useNavigate();

const user=

localStorage.getItem(
"currentUser"
);

const pending=

JSON.parse(

localStorage.getItem(
"pendingOrder"
)

);

const pay=()=>{

const options={

key:

"rzp_test_Sx3EbIvw5QdwWp",

amount:

pending.total*
100,

currency:

"INR",

name:

"BookStore",

description:

"Book Order",

handler:function(){

const cart=

JSON.parse(

localStorage.getItem(

`cart_${user}`

)

)||[];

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
pending.address,

total:
pending.total,

payment:
"Net Banking",

status:
"Paid"

});

localStorage.setItem(

`orders_${user}`,

JSON.stringify(
orders
)

);

navigate(
"/orders"
);

},

theme:{

color:
"#2563eb"

}

};

const rzp=

new window.Razorpay(
options
);

rzp.open();

};

return(

<div
className=
"container mt-5"
>

<h1>

💳 Razorpay Test Mode

</h1>

<br/>

<h3>

Amount:
₹ {pending.total}

</h3>

<br/>

<button

className=
"btn btn-success"

onClick=
{pay}

>

Pay Now

</button>

</div>

);

}

export default Payment;