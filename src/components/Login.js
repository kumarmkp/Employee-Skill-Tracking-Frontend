import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import API_BASE_URL from "../config";


function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();



    const handleLogin = async (e) => {

        e.preventDefault();


        try {

            const response = await axios.post(
                `${API_BASE_URL}/auth/login`,
                {
                    email: email,
                    password: password
                }
            );


            alert("Login Successful");


            // Save user details
            localStorage.setItem(
                "user",
                JSON.stringify(response.data)
            );



            // Redirect based on role

            if(response.data.role === "ADMIN") {

                navigate("/admin-dashboard");

            } else {

                navigate("/employee-dashboard");

            }



        } catch(error) {


            if(error.response){

                alert(error.response.data);

            }
            else{

                alert("Server not running");

            }

        }

    };



    return (

        <div
            style={{
                width:"350px",
                margin:"100px auto",
                padding:"25px",
                border:"1px solid #ddd",
                borderRadius:"10px",
                textAlign:"center",
                boxShadow:"0px 0px 15px #ccc"
            }}
        >


            <h2>
                Employee Portal Login
            </h2>



            <form onSubmit={handleLogin}>


                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e)=>setEmail(e.target.value)}
                    style={{
                        width:"100%",
                        padding:"10px",
                        marginBottom:"15px"
                    }}
                    required
                />



                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e)=>setPassword(e.target.value)}
                    style={{
                        width:"100%",
                        padding:"10px",
                        marginBottom:"15px"
                    }}
                    required
                />



                <button
                    type="submit"
                    style={{
                        width:"100%",
                        padding:"10px",
                        background:"#007bff",
                        color:"white",
                        border:"none",
                        borderRadius:"5px",
                        fontSize:"16px"
                    }}
                >
                    Login
                </button>



            </form>


        </div>

    );

}


export default Login;