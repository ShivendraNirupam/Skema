"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { SignInSchema } from "@/lib/validatorSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { z } from "zod";

type SignInForm = z.infer<typeof SignInSchema>;

export default function LoginPage() {
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(SignInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSubmit = (data: SignInForm) => {
    authClient.signIn.email(
      { callbackURL: "/", email: data.email, password: data.password },
      {
        onError: (error) => {
          toast.error(error.error.message || "Failed to sign in");
        },
        onSuccess: () => {
          router.push("/");
        },
      }
    );
  };

  const googelSignIn = async () => {
    authClient.signIn.social(
      {
        provider: "google",
      },
      {
        onSuccess: () => {
          router.push("/workflow");
        },
      }
    );
  };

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
              Sign In to Skema
            </h1>
            <p className="text-sm">Welcome back! Sign in to continue</p>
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
              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div className="space-y-0.5">
              <div className="flex items-center justify-between">
                <Label htmlFor="password">Password</Label>
                <Button asChild variant="link" size="sm">
                  <Link href="/auth/forgot-password">Forgot your password?</Link>
                </Button>
              </div>
              <Input {...register("password")} type="password" id="password" />
              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            <Button type="submit" className="w-full">
              {isSubmitting ? (
                <div className="w-[50%] flex justify-center">
                  <div className="loading size-4 bg-transparent border-2 border-t-0 border-b-black rounded-full"></div>
                </div>
              ) : (
                <div>Sign In</div>
              )}
            </Button>
          </div>

          <hr className="my-4 border-dashed" />

          <div className="mt-6 grid grid-cols-2 gap-3">
            <Button
              type="button"
              variant="outline"
              asChild
              onClick={googelSignIn}
            >
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="0.98em"
                  height="1em"
                  viewBox="0 0 256 262"
                  className="mr-2"
                >
                  <path
                    fill="#4285f4"
                    d="M255.878 133.451c0-10.734-.871-18.567-2.756-26.69H130.55v48.448h71.947c-1.45 12.04-9.283 30.172-26.69 42.356l-.244 1.622l38.755 30.023l2.685.268c24.659-22.774 38.875-56.282 38.875-96.027"
                  />
                  <path
                    fill="#34a853"
                    d="M130.55 261.1c35.248 0 64.839-11.605 86.453-31.622l-41.196-31.913c-11.024 7.688-25.82 13.055-45.257 13.055c-34.523 0-63.824-22.773-74.269-54.25l-1.531.13l-40.298 31.187l-.527 1.465C35.393 231.798 79.49 261.1 130.55 261.1"
                  />
                  <path
                    fill="#fbbc05"
                    d="M56.281 156.37c-2.756-8.123-4.351-16.827-4.351-25.82c0-8.994 1.595-17.697 4.206-25.82l-.073-1.73L15.26 71.312l-1.335.635C5.077 89.644 0 109.517 0 130.55s5.077 40.905 13.925 58.602z"
                  />
                  <path
                    fill="#eb4335"
                    d="M130.55 50.479c24.514 0 41.05 10.589 50.479 19.438l36.844-35.974C195.245 12.91 165.798 0 130.55 0C79.49 0 35.393 29.301 13.925 71.947l42.211 32.783c10.59-31.477 39.891-54.251 74.414-54.251"
                  />
                </svg>
                Google
              </div>
            </Button>

            <Button type="button" variant="outline" asChild>
              <a href="/api/auth/github">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="1em"
                  height="1em"
                  viewBox="0 0 256 256"
                  className="mr-2"
                >
                  <path
                    fill="currentColor"
                    d="M128 0C57.307 0 0 57.307 0 128c0 56.555 36.676 104.534 87.535 121.508 6.393 1.18 8.73-2.78 8.73-6.174 0-3.042-.117-13.11-.173-23.802-35.567 7.73-43.062-15.173-43.062-15.173-5.82-14.795-14.207-18.71-14.207-18.71-11.609-7.94 0.879-7.78 0.879-7.78 12.837 0.902 19.602 13.182 19.602 13.182 11.408 19.537 29.938 13.902 37.219 10.618 1.156-8.258 4.462-13.902 8.125-17.096-28.406-3.23-58.27-14.205-58.27-63.17 0-13.957 4.988-25.372 13.182-34.318-1.32-3.23-5.717-16.247 1.248-33.84 0 0 10.75-3.44 35.213 13.11 10.213-2.84 21.164-4.26 32.068-4.314 10.904.054 21.855 1.474 32.068 4.314 24.46-16.55 35.19-13.11 35.19-13.11 6.967 17.593 2.588 30.61 1.268 33.84 8.214 8.946 13.16 20.361 13.16 34.318 0 49.09-29.912 59.91-58.426 63.08 4.59 3.96 8.69 11.76 8.69 23.7 0 17.11-.156 30.91-.156 35.12 0 3.42 2.31 7.42 8.78 6.17C219.335 232.52 256 184.54 256 128 256 57.307 198.693 0 128 0Z"
                  />
                </svg>
                GitHub
              </a>
            </Button>
          </div>
        </div>

        <div className="bg-muted rounded-b-[var(--radius)] border-t p-3">
          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Button asChild variant="link" className="px-1">
              <Link href="/signup">Create account</Link>
            </Button>
          </p>
        </div>
      </form>
    </section>
  );
}
