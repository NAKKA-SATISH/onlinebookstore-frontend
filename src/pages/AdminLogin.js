import React,{useState}
from "react";

import axios from "axios";

import {
useNavigate
}
from "react-router-dom";

import "./Auth.css";

function AdminLogin(){

const navigate=
useNavigate();

const [admin,setAdmin]=
useState({

username:"",
password:""

});

const [msg,setMsg]=
useState("");

const change=(e)=>{

setAdmin({

...admin,

[e.target.name]:
e.target.value

});

};

const login=()=>{

axios

.post(

"http://localhost:8080/admin/login",

admin

)

.then((res)=>{

if(
res.data==="SUCCESS"
){

navigate(
"/admin"
);

}

else{

setMsg(
"Invalid Admin"
);

}

});

};

return(

<div className="auth-bg">

<div className="glass">

<h1>

👑 Admin Login

</h1>

<input

name="username"

placeholder="Admin Username"

onChange={change}

/>

<input

type="password"

name="password"

placeholder="Password"

onChange={change}

/>

<p>

{msg}

</p>

<button
onClick={login}
>

Admin Login

</button>

</div>

</div>

);

}

export default AdminLogin;