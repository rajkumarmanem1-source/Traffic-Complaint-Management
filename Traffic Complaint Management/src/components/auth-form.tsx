"use client";

import * as React from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { KeyRound, Loader2, LogIn, UserPlus } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  FieldError,
  Input,
  Label,
} from "@/components/ui";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

type Mode = "login" | "register" | "reset";

type Values = {
  fullName?: string;
  email: string;
  phone?: string;
  password?: string;
};

const copy: Record<
  Mode,
  { title: string; description: string; cta: string; icon: React.ReactNode }
> = {
  login: {
    title: "Sign in to your account",
    description:
      "Access your complaint dashboard, notifications and escalation history.",
    cta: "Sign in",
    icon: <LogIn />,
  },
  register: {
    title: "Create a citizen account",
    description:
      "Register once to file complaints faster and follow every case in one place.",
    cta: "Create account",
    icon: <UserPlus />,
  },
  reset: {
    title: "Reset your password",
    description:
      "Enter the email linked to your account and we will send reset instructions.",
    cta: "Send reset link",
    icon: <KeyRound />,
  },
};

export function AuthForm({ mode }: { mode: Mode }) {
  const { toast } = useToast();
  const [done, setDone] = React.useState<string | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    defaultValues: { fullName: "", email: "", phone: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, ...values }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        toast({
          title: "Request failed",
          description: data.error ?? "Please check your details and retry.",
          variant: "error",
        });
        return;
      }
      if (mode === "login") {
        toast({
          title: `Welcome back, ${data.user?.name ?? "citizen"}`,
          description: "Your complaint dashboard will open shortly.",
          variant: "success",
        });
        setDone("You are signed in. The citizen dashboard is in preparation.");
      } else if (mode === "register") {
        toast({
          title: "Account created",
          description: "You can now sign in with your credentials.",
          variant: "success",
        });
        setDone("Account created successfully. Please sign in to continue.");
      } else {
        toast({
          title: "Check your inbox",
          description: data.message,
          variant: "success",
        });
        setDone(data.message as string);
      }
      reset();
    } catch {
      toast({
        title: "Network error",
        description: "Check your connection and try again.",
        variant: "error",
      });
    }
  });

  const c = copy[mode];

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader>
        <CardTitle>{c.title}</CardTitle>
        <CardDescription>{c.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {done ? (
          <p className="rounded-lg border border-[var(--border)] bg-[var(--muted)] p-4 text-sm">
            {done}
          </p>
        ) : null}
        <form onSubmit={onSubmit} noValidate className="mt-4 space-y-4">
          {mode === "register" ? (
            <div className="space-y-2">
              <Label htmlFor="fullName">Full name *</Label>
              <Input
                id="fullName"
                {...register("fullName", {
                  required: "Enter your full name",
                  minLength: { value: 3, message: "Minimum 3 characters" },
                })}
              />
              <FieldError message={errors.fullName?.message} />
            </div>
          ) : null}

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              {...register("email", {
                required: "Enter your email address",
                pattern: {
                  value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                  message: "Enter a valid email address",
                },
              })}
            />
            <FieldError message={errors.email?.message} />
          </div>

          {mode === "register" ? (
            <div className="space-y-2">
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" {...register("phone")} />
            </div>
          ) : null}

          {mode !== "reset" ? (
            <div className="space-y-2">
              <Label htmlFor="password">Password *</Label>
              <Input
                id="password"
                type="password"
                autoComplete={
                  mode === "login" ? "current-password" : "new-password"
                }
                {...register("password", {
                  required: "Enter your password",
                  minLength:
                    mode === "register"
                      ? { value: 8, message: "Minimum 8 characters" }
                      : undefined,
                })}
              />
              <FieldError message={errors.password?.message} />
            </div>
          ) : null}

          <Button type="submit" className="w-full" disabled={isSubmitting}>
            {isSubmitting ? <Loader2 className="animate-spin" /> : c.icon}
            {c.cta}
          </Button>
        </form>

        <div className="mt-6 space-y-2 text-sm text-[var(--muted-foreground)]">
          {mode === "login" ? (
            <>
              <p>
                <Link
                  href="/forgot-password"
                  className="text-[var(--primary)] hover:underline"
                >
                  Forgot your password?
                </Link>
              </p>
              <p>
                New here?{" "}
                <Link
                  href="/register"
                  className="text-[var(--primary)] hover:underline"
                >
                  Create an account
                </Link>
              </p>
            </>
          ) : null}
          {mode === "register" ? (
            <p>
              Already registered?{" "}
              <Link
                href="/login"
                className="text-[var(--primary)] hover:underline"
              >
                Sign in
              </Link>
            </p>
          ) : null}
          {mode === "reset" ? (
            <p>
              Remembered it?{" "}
              <Link
                href="/login"
                className="text-[var(--primary)] hover:underline"
              >
                Back to sign in
              </Link>
            </p>
          ) : null}
        </div>
      </CardContent>
    </Card>
  );
}
