"use client"
import { authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation"
import { useEffect } from "react";

export default function WorkFlow() {
    const router = useRouter();
    useEffect(() => {
        authClient.getSession().then( session => {
            if(session.data == null) router.push("/auth/login")
        })
    }, [router])
    return (
        <div>
            Hello
        </div>
    )
}