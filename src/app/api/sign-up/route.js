import connectDB from "@/lib/dbConnect";

import bcrypt from "bcryptjs";
import { sendVerificationEmail } from "@/helpers/sendVerificationEmail";
import AdminModel from "@/model/admin";

export async function POST(request) {
    await connectDB();

    try {
        const { username, email, password, fullName } = await request.json();
        if (!username || !email || !password || !fullName) {
            return Response.json(
                {
                    success: false,
                    message: "All Fields are mandatory",
                },
                { status: 400 })
        }

        const existingUserVerifiedByUsername = await AdminModel.findOne({
            username,
            isVerified: true,
        });

        // if existing by username and verified
        if (existingUserVerifiedByUsername) {
            return Response.json(
                {
                    success: false,
                    message: "Username is already taken",
                },
                { status: 400 }
            );
        }

        const existingUserByEmail = await AdminModel.findOne({
            email,
        });
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // if existing by email 
        if (existingUserByEmail) {
            // if verified
            if (existingUserByEmail.isVerified) {
                return Response.json(
                    {
                        success: false,
                        message: "Email is already taken",
                    },
                    { status: 400 }
                );
            } else {
                // new password and otp
                const hashedPassword = await bcrypt.hash(password, 10);
                existingUserByEmail.username = username;
                existingUserByEmail.password = hashedPassword;
                existingUserByEmail.verifyCode = otp;
                existingUserByEmail.fullName = fullName;
                existingUserByEmail.verifyCodeExpiry = new Date(Date.now() + 3600000);
                await existingUserByEmail.save();
            }
        } else {
            // now can register with new data
            const hashedPassword = await bcrypt.hash(password, 10);
            const expiryDate = new Date();
            expiryDate.setHours(expiryDate.getHours() + 1);
            const newUser = await AdminModel.create({
                username,
                fullName,
                email,
                password: hashedPassword,
                verifyCode: otp,
                verifyCodeExpiry: expiryDate,
            });
        }
        
        const emailResendResponse = await sendVerificationEmail(
            email,
            username,
            otp
        );

        if (!emailResendResponse.success) {
            return Response.json(
                {
                    success: false,
                    message: emailResendResponse.message,
                },
                { status: 500 }
            );
        }
        // finally successful
        return Response.json(
            {
                success: true,
                message: "User Registered Successfully and Verification Email sent",
            },
            { status: 201 }
        );
    } catch (error) {
        console.error("Error Registring user", error);
        return Response.json(
            {
                success: false,
                message: "Error Registring user",
            },
            {
                status: 500,
            }
        );
    }
}
