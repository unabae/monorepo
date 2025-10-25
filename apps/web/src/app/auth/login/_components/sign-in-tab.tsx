"use client";

import { useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
// import { useSignIn } from "@/hooks/useAuth";
import { useTransition } from "react";
import { signInSchema, SignInForm } from "shared/schemas/signInSchema";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

// Sign-in only needs email and password

export function SignInTab() {
  // const signInMutation = useSignIn();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const router = useRouter();

  const form = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const subscription = form.watch(() => setErrorMessage(null));
    return () => subscription.unsubscribe();
  }, [form]);

  async function handleSubmit(data: SignInForm) {
    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/sign-in/email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email: data.email,
            password: data.password,
          }),
          credentials: "include",
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Sign-in failed:", errorData);
        setErrorMessage(errorData.message || "Sign-up failed");
        return;
      }
      const responseData = await response.json();
      console.log("Sign-in successful:", responseData);
      router.push("/");
    } catch (error) {
      console.error("Error during sign-up:", error);
    }
  }

  return (
    <div className="px-4 mx-auto my-6">
      <form className="space-y-4" onSubmit={form.handleSubmit(handleSubmit)}>
        <FieldGroup>
          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                {/* data-invalid - Returns true or false and checking if the data is valid or not */}
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <Input
                  {...field}
                  // type="email"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          <Controller
            control={form.control}
            name="password"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="password">Password</FieldLabel>
                <Input
                  {...field}
                  type="password"
                  id={field.name}
                  aria-invalid={fieldState.invalid}
                />
                {fieldState.invalid && (
                  <FieldError errors={[fieldState.error]} />
                )}
              </Field>
            )}
          />
          {errorMessage && (
            <div className="p-3 text-sm text-red-500 bg-red-50 rounded-md">
              {errorMessage}
            </div>
          )}
          <Button>Sign In</Button>
        </FieldGroup>
      </form>
    </div>
  );
}
