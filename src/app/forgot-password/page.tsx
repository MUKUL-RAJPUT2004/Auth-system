"use client"

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import toast from 'react-hot-toast';

export default function ForgotPasswordPage() {
    const router = useRouter();
    const [email, setEmail] = useState("");
    const sendResetLink = async () => {

        const response = await axios.post("/api/users/forgot-password", { email });
        if (response.status === 200) {
            toast.success("Password reset link sent!");
            router.push("/login");
        } else {
            toast.error("Error sending password reset link.");
        }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
           <div className='w-96 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
             <h1 className="text-2xl font-bold text-center mb-4">Forgot Password</h1>
            <form>
                <input
                    type="email"
                    placeholder="Enter your email"
                    className="border p-2 mb-4"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    />
                <button type="submit"
                    className="bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors duration-300"
                    onClick={sendResetLink}
                    >
                        Send Reset Link
                    </button>
            </form>
           </div>
        </div>
    );
}

        
