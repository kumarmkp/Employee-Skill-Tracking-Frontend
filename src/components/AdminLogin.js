import React, {useState} from "react";
import {useNavigate} from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";


function AdminLogin(){

const [email,setEmail]=useState("");
const [password,setPassword]=useState("");

const navigate = useNavigate();


const handleLogin = async(e)=>{

e.preventDefault();

try{

const response = await axios.post(
`${API_BASE_URL}/auth/login`,
{
email,
password
}
);


if(response.data.role==="ADMIN"){

localStorage.setItem(
"user",
JSON.stringify(response.data)
);

alert("Admin Login Successful");

navigate("/admin-dashboard");

}
else{

alert("You are not Admin");

}


}
catch(error){

alert("Invalid Email or Password");

}

};


return (

<div style={{
height:"100vh",
display:"flex",
justifyContent:"center",
alignItems:"center",
background:"linear-gradient(135deg,#141e30,#243b55)"
}}>


<div style={{
width:"380px",
padding:"35px",
background:"white",
borderRadius:"15px",
boxShadow:"0 10px 25px rgba(0,0,0,0.3)"
}}>


<h2 style={{
textAlign:"center",
color:"#243b55",
marginBottom:"25px"
}}>
🔐 Admin Login
</h2>


<form onSubmit={handleLogin}>


<input
type="email"
placeholder="Admin Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"15px",
borderRadius:"8px",
border:"1px solid #ccc"
}}
/>


<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
style={{
width:"100%",
padding:"12px",
marginBottom:"20px",
borderRadius:"8px",
border:"1px solid #ccc"
}}
/>


<button
style={{
width:"100%",
padding:"12px",
background:"#243b55",
color:"white",
border:"none",
borderRadius:"8px",
fontSize:"16px",
cursor:"pointer"
}}
>
Login as Admin
</button>


</form>


</div>


</div>

);


}


export default AdminLogin;