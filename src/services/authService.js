import axios from "axios";

const URL =
"http://localhost:8080/auth";

export const signup =
(data)=>
axios.post(
URL+"/signup",
data
);

export const login =
(data)=>
axios.post(
URL+"/login",
data
);