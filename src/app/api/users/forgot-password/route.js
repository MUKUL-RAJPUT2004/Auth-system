import { NextRequest, NextResponse } from "next/server";
import { sendEmail } from "@/helpers/pass-mail";
import User from "@/models/userModel.js";
import {connect} from "@/dbConfig/dbConfig";
 

export async function POST(request) {
    await connect();
    try {
        const { email } = await request.json();

        const user = await User.findOne({ email });
        if (!user) {
            return NextResponse.json({ error: "User not found" }, { status: 404 });
        }

        await sendEmail({
            email: user.email,
            emailType: "RESET_PASSWORD",
            userId: user._id
        });

        return NextResponse.json({ message: "Password reset email sent" }, { status: 200 });
    } catch (error) {
        console.error("Error in forgot password route:", error);
        return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
    }
}