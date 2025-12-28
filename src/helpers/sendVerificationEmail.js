import { resend } from "@/lib/resend";
import VerificationEmail from "../../emails/VerificationEmail";

export async function sendVerificationEmail(
    email,
    username,
    verifyCode
) {
    try {
        const resp = await resend.emails.send({
            from: "Acme <ishanrastogi@resend.dev>",
            to: email,
            subject: "Ishan Rastogi | Verification Code",
            react: VerificationEmail({ username, otp: verifyCode }),
        });
        if (resp.error) throw new Error(resp.error.toString());
        return {
            success: true,
            message: "Verification Email Sent Successfully",
        };
    } catch (emailError) {
        console.error("Error Sending the Verification Email", emailError);
        return {
            success: false,
            message: "Failed to send Verification Email: ",
        };
    }
}
