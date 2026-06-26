import React,{useState} from "react";

import {
useNavigate,
Link
}
from "react-router-dom";

import {
login
}
from "../services/authService";

import "./Auth.css";

function Login(){

const navigate=
useNavigate();

const [user,setUser]=
useState({

username:"",
password:""

});

const [error,setError]=
useState("");

const change=(e)=>{

setUser({

...user,

[e.target.name]:
e.target.value

});

};

const submit=()=>{

if(
!user.username||
!user.password
){

setError(
"Fill all fields"
);

return;

}

login(user)

.then((res)=>{

if(
res.data==="SUCCESS"
){

localStorage.setItem(
"isLoggedIn",
"true"
);

localStorage.setItem(
"currentUser",
user.username
);

navigate("/home");

}

else{

setError(
"Invalid Credentials"
);

}

});

};

return(

<div className="auth-bg">

<div className="glass">

<h1>

📚 Login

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

<p>{error}</p>

<button
onClick={submit}
>

Login

</button>


<p>

Are You Admin? 

<Link to="/admin/login">

 Admin login

</Link>

</p>

<p>

No Account?

<Link to="/">

 Sign Up

</Link>

</p>

</div>

</div>

);

}

export default Login;