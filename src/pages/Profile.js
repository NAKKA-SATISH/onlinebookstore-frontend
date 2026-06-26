import React,
{
useState
}
from "react";

import {
useNavigate
}
from "react-router-dom";

import Navbar
from "../components/Navbar";

function Profile(){

const navigate=
useNavigate();

const user=

localStorage.getItem(
"currentUser"
);

const [address,setAddress]=

useState(

localStorage.getItem(

`address_${user}`

)

||

""

);

const saveAddress=()=>{

localStorage.setItem(

`address_${user}`,

address

);

alert(
"Address Saved"
);

};

const logout=()=>{

localStorage.removeItem(
"isLoggedIn"
);

navigate(
"/login"
);

};

return(

<>

<Navbar/>

<div
className="container mt-5"
>

<h1>

👤 My Profile

</h1>

<br/>

<h3>

Username:
{user}

</h3>

<br/>

<textarea

className=
"form-control"

rows="5"

value=
{address}

placeholder=
"Enter Address"

onChange=
{(e)=>

setAddress(
e.target.value
)

}

/>

<br/>

<button

className=
"btn btn-success"

onClick=
{saveAddress}

>

Save Address

</button>

<br/>
<br/>

<div
className=
"card p-3"
>

Saved Address

<br/>

{

localStorage.getItem(

`address_${user}`

)

||

"No Address"

}

</div>

<br/>

<button

className=
"btn btn-danger"

onClick=
{logout}

>

Logout

</button>

</div>

</>

);

}

export default Profile;