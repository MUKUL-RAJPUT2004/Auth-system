import {connect} from "@/dbConfig/dbConfig";
import { NextRequest, NextResponse } from "next/server";
import User from "@/models/userModel.js";
import bcryptjs from "bcryptjs";


export async function POST(request: NextRequest){
    console.log("New password route hit");
    
    await connect();


    try {
        const reqBody = await request.json();
        const {token, newPassword} = reqBody;
        const user = await User.findOne({
            forgotPasswordToken: token,
            forgotPasswordExpiry: { $gt: Date.now() }
        })
        console.log("User found:", user);
        if(!user){
            return NextResponse.json({error: "Invalid or expired token"}, {status: 400});
        }   
        //hash new password
        const salt = await bcryptjs.genSalt(10);
        const hashedPassword = await bcryptjs.hash(newPassword, salt);
        console.log("New password hashed successfully");
        //update user password and clear token
        user.password = hashedPassword;
        user.forgotPasswordToken = undefined;
        user.forgotPasswordExpiry = undefined;
        await user.save();
        console.log("User password updated successfully");
        

        return NextResponse.json({
            message: "Password reset successfully",
            success: true
        });
        
    } catch (error: unknown) {
        return NextResponse.json({ error: error instanceof Error ? error.message : "Internal Server Error" }, { status: 500 });
    }
}