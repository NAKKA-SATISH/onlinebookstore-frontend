import React,{useState}
from "react";

import {
signup
}
from "../services/authService";

import {
useNavigate,
Link
}
from "react-router-dom";

import "./Auth.css";

function Signup(){

const navigate=
useNavigate();

const [user,setUser]=
useState({

username:"",
password:""

});

const [message,setMessage]=
useState("");

const change=(e)=>{

setUser({

...user,

[e.target.name]:
e.target.value

});

};

const register=()=>{

if(
!user.username||
!user.password
){

setMessage(
"Fill all fields"
);

return;

}

signup(user)

.then(()=>{

navigate(
"/login"
);

})

.catch(()=>{

setMessage(
"Registration Failed"
);

});

};

return(

<div className="auth-bg">

<div className="glass">

<h1>

📖 Register

</h1>

<input

name="username"

placeholder="Username"

onChange={change}

/>

<input

type="password"

name="password"

placeholder="Password"

onChange={change}

/>

<p>

{message}

</p>

<button
onClick={register}
>

Register

</button>

<p>

Already Account?

<Link to="/login">

 Login

</Link>

</p>

</div>

</div>

);

}

export default Signup;