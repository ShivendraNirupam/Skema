import { z } from "zod";

export const SignUpSchema = z.object({
    email: z.email(),
    username: z.string().min(6, {error: "UserName must be atleast 6 characters long"}).trim(),
    password: z.string().min(6, {error: "Password must be atleast 6 character long"}).trim()
});

export const SignInSchema = z.object({
    email: z.email(),
    password: z.string().trim()
})

export const ForgotPasswordSchema = z.object({
    email: z.email()
})

export const ResetPasswordSchema = z.object({
    newPassword: z.string().trim().min(6, {error: "Password must be atleast 6 characters long"}),
    confirmPassword: z.string().trim().min(6, {error: "Password must be atleast 6 characters long"})
})