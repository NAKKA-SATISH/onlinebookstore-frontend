import React, { useEffect, useState } from "react";

function Cart() {

const [cart,setCart] = useState([]);

useEffect(()=>{

const data = JSON.parse(localStorage.getItem("cart")) || [];

setCart(data);

},[]);


const removeItem = (index)=>{

const updatedCart = [...cart];

updatedCart.splice(index,1);

setCart(updatedCart);

localStorage.setItem("cart",JSON.stringify(updatedCart));

}


const totalPrice = cart.reduce((sum,item)=>sum+item.price,0);


return(

<div className="container mt-4">

<h2>Your Cart</h2>

{cart.length === 0 ? (

<h4>Cart is Empty</h4>

):( 

<table className="table table-bordered">

<thead>

<tr>
<th>Title</th>
<th>Author</th>
<th>Price</th>
<th>Action</th>
</tr>

</thead>

<tbody>

{cart.map((item,index)=>(

<tr key={index}>

<td>{item.title}</td>
<td>{item.author}</td>
<td>{item.price}</td>

<td>

<button
className="btn btn-danger"
onClick={()=>removeItem(index)}
>
Remove
</button>

</td>

</tr>

))}

</tbody>

</table>

)}

<h4>Total Price : ₹ {totalPrice}</h4>

</div>

)

}

export default Cart;