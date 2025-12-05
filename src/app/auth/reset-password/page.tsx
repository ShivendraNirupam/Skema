"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/auth-client";
import { ResetPasswordSchema } from "@/lib/validatorSchema";
import { Eye, EyeOff } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import z from "zod";

type ResetPasswordForm = z.infer<typeof ResetPasswordSchema>;

export default function ResetPassword() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordForm>();
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");
  const error = searchParams.get("error");

  const onSubmit = async (data: ResetPasswordForm) => {
    if (token == null) return;

    if (data.newPassword !== data.confirmPassword) {
      toast.error("New Password and Rewrite password don't match.Try again");
      return;
    }
    await authClient.resetPassword(
      {
        newPassword: data.newPassword,
        token,
      },
      {
        onError: (error) => {
          toast.error(error.error.message || "Failed to reset Password");
        },
        onSuccess: () => {
          toast.success("Password changed successfully");
          setTimeout(() => {
            router.push("/auth/login"); 
          }, 1000);
        },
      }
    );
  };

  return (
    <div className="h-screen flex justify-center items-center">
      <div className="bg-card m-auto h-fit w-full max-w-sm rounded-[calc(var(--radius)+.125rem)] border px-5 py-5 shadow-md flex flex-col gap-2">
        <h1 className="text-2xl font-bold text-center my-2">
          Reset Your password
        </h1>
        <hr />
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex flex-col my-4 gap-4">
            <div className="space-y-2">
              <Label htmlFor="password">New Password</Label>
              <div className="relative">
                <Input
                  {...register("newPassword")}
                  type={showPassword ? "text" : "password"}
                  id="password"
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="confirmpPassword">Rewrite Password</Label>
              <div className="relative">
                <Input
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  id="confirmpPassword"
                  placeholder="Password"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
            </div>
          </div>
          <Button type="submit" className="w-full">
            {isSubmitting ? (
              <div className="w-[50%] flex justify-center">
                <div className="loading size-4 bg-transparent border-2 border-t-0 border-b-black rounded-full"></div>
              </div>
            ) : (
              <div>Reset</div>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
}
