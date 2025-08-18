"use client"; //making it a client side component
import Link from "next/link";
import React, {useEffect} from "react";
import { useRouter } from "next/navigation";        //latest
import axios from "axios";   
import toast from "react-hot-toast";



export default function LoginPage() {
    const router = useRouter();
    const [user, setUser] = React.useState({
        email: "",
        password: "",
       
    })
    const [buttonDisabled, setButtonDisabled] = React.useState(false);

    useEffect(() => {
      if(user.email.length > 0 && user.password.length >0){
          setButtonDisabled(false);
        } else{
          setButtonDisabled(true);
        }
    }, [user]);

    const [loading, setLoading] = React.useState(false);

    const onLogin = async () => {
      try {
        setLoading(true);
        const response = await axios.post("/api/users/login", user);
        console.log("Login success", response.data);
        toast.success("Login successful!");
        // Redirect to profile after successful login
        router.push("/profile");
        

    } catch (error: unknown) {
        console.log("Login failed", error instanceof Error ? error.message : String(error));
        // toast.error(error.message); //hw
      } finally {
        setLoading(false);
      }
    }

    return(
        <div className="flex flex-col items-center justify-center min-h-screen py-2  ">
          <h1 className="text-5xl font-bold">{loading ? "Processing..." : "Login"}</h1>
          <div className="h-20"></div>
          <hr />

          <div className="flex flex-col w-96 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300">
            <label htmlFor="email">Email</label>
          <input
          className="border border-gray-300 p-2 rounded-md mb-4"
            type="text"
            id="email"
            value={user.email}
            onChange={(e) => setUser({ ...user, email: e.target.value })}
            placeholder="Enter your email"
          />

          <label htmlFor="password">Password</label>
          <input
          className="border border-gray-300 p-2 rounded-md mb-4"
            type="text"
            id="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
            placeholder="Enter your password"
          />

          <button
          className="bg-blue-500 text-white p-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-600 focus:ring-opacity-50 hover:bg-blue-600 transition-colors duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={onLogin}
          disabled={buttonDisabled}
          >
            {buttonDisabled? "No Login":"Login"}
          </button>
          <div className=" m-4 text-center">
             <Link href="/signup" className="text-blue-500 hover:underline" >Visit SignUp Page</Link>
             <span> || </span>
             <Link href="/forgot-password" className="text-blue-500 hover:underline" >Forgot Password</Link>

          </div>
          </div>
        </div>
    )
}