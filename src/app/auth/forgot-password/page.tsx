"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { ForgotPasswordSchema} from "@/lib/validatorSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type ForgotPasswordForm = z.infer<typeof ForgotPasswordSchema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(ForgotPasswordSchema),
    defaultValues: {
      email: "",
    },
  });

 const onSubmit = async(data: ForgotPasswordForm) => {
  authClient.requestPasswordReset({
    ...data,
    redirectTo: "/auth/reset-password"
  }, {
    onError: (error) => {
      toast.error(error.error.message || "Failed to sent the rest password email")
    },
    onSuccess: () => {
      toast.success("Password reset email sent successfully")
    }
  })
 }
  useEffect(() => {
    authClient.getSession().then(session => {
      if(session.data != null) router.push("/") //change this to required route
    })
  }, [router])

  return (
    <section className="flex min-h-screen bg-zinc-50 px-4 py-16 md:py-32 dark:bg-transparent">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border p-0.5 shadow-md"
      >
        <div className="p-8 pb-6">
          <div className="w-full flex flex-col items-center mb-4">
            <h1 className="mb-1 mt-4 text-xl font-semibold">
              Hello!
            </h1>
            <p className="text-sm">Forgot your password! Don't worry</p>
          </div>

          <div className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                {...register("email")}
                type="email"
                id="email"
                placeholder="you@example.com"
              />
            </div>

            <div className="w-full flex gap-4 justify-end">
              <Button size={"lg"} className="font-bold" onClick={() => {router.push("/auth/login")}}>Back</Button>
              <Button type="submit" className="font-bold" size={"lg"}>
              {isSubmitting ? (
                <div className="flex justify-center">
                  <div className="loading size-4 bg-transparent border-2 border-t-0 border-b-black rounded-full"></div>
                </div>
              ) : (
                <div>Reset</div>
              )}
            </Button>
            </div>
          </div>
        </div>

       
      </form>
    </section>
  );
}
