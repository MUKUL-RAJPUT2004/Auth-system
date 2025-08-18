"use client";   
import React from 'react';
import { useRouter } from 'next/navigation';
import axios from 'axios';
import { useState, useEffect } from 'react';




export default function NewPasswordPage() {
    const router = useRouter();

    const [token, setToken] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const resetPassword = async () => {
        if(newPassword !== confirmPassword){
            alert("Passwords do not match");
            return;
        }

        try {
            await axios.post("/api/users/new-password", { token, newPassword });
            alert("Password reset successfully! You can now login with your new password.");
            router.push("/login");
        } catch (error: unknown) {
            const errorMsg = error instanceof Error ? error.message : "Failed to reset password. Please try again.";
            console.error("Error resetting password:", errorMsg);
            alert(errorMsg);
        }
    }

        useEffect(() => {
            const urlToken = window.location.search.split('=')[1];
            setToken(urlToken || "");
            console.log("Token from URL:", urlToken);
        }, [])
    
        

    return (
        <div className="flex flex-col items-center justify-center min-h-screen py-2 ">
            <div className='w-96 p-4 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300'>
            <h1 className="text-2xl font-bold text-center mb-4">Set New Password</h1>
                
                <input
                    type="password"
                    placeholder="New Password" 
                    className="border p-2 mb-4 w-full"
                    value={newPassword}
                    onChange={(e) => setNewPassword(e.target.value)}
                    />
                <input
                    type="password"
                    placeholder="Confirm New Password"
                    className="border p-2 mb-4 w-full"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    />
                <button
                    type="submit"
                    className=" bg-blue-500 text-white p-2 rounded hover:bg-blue-600 transition-colors duration-300"
                    onClick = {resetPassword}
               >Reset Password</button>
            
            </div>
        </div>
    );
}
