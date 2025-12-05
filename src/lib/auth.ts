import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import mongoose from "mongoose";
import { connectDb } from "@/db/dbconfig";
import { nextCookies } from "better-auth/next-js";
import { resetEmailPassword } from "./mail";

await connectDb();
const client = mongoose.connection.getClient()
const db = client.db();
export const auth = betterAuth({
    
    emailAndPassword: {
        enabled: true,
        sendResetPassword: async({user, url}) => {
            await resetEmailPassword({user, url})
        }
    },
   
    socialProviders: {
        github: {
            prompt: "select_account",
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
        google: {
            prompt: "select_account",
            clientId: process.env.GOOGLE_CLIENT_ID as string,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
        }

    },
    session: {
        cookieCache: {
            enabled: true,
            maxAge: 60 * 5
        }
    },
    plugins: [nextCookies()],
    database: mongodbAdapter(db, {
        client
    }),

});