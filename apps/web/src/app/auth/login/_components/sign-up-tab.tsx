"use client";

import { useEffect, useState } from "react";
import { Controller, set, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { signUpSchema, SignUpForm } from "shared/schemas/signUpSchema";
import {
  FieldGroup,
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field";

export function SignUpTab() {
  // const signInMutation = useSignIn();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const form = useForm<SignUpForm>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
    },
  });

  useEffect(() => {
    const subscription = form.watch(() => setErrorMessage(null));
    return () => subscription.unsubscribe();
  }, [form]);

  async function handleSubmit(data: SignUpForm) {
    try {
      const response = await fetch(
        "http://localhost:3000/api/auth/sign-up/email",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            password: data.password,
          }),
        }
      );

      if (!response.ok) {
        const errorData = await response.json();
        console.error("Sign-up failed:", errorData);
        setErrorMessage(errorData.message || "Sign-up failed");
        return;
      }
      const responseData = await response.json();
      console.log("Sign-up successful:", responseData);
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
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                {/* data-invalid - Returns true or false and checking if the data is valid or not */}
                <FieldLabel htmlFor="name">Name</FieldLabel>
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
          <Button>Sign Up</Button>
        </FieldGroup>
      </form>
    </div>
  );
}
