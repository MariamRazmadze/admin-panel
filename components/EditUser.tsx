"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller } from "react-hook-form";
import { FieldGroup, FieldLabel, Field, FieldError } from "./ui/field";
import { Input } from "./ui/input";

import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";

const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: "username must be at least 2 characters." })
    .max(50, { message: "username must be at most 32 characters." }),
  email: z.email({ message: "Invalid Email Address" }),
  phone: z.string().min(9).max(15),
  location: z.string().min(2),
  role: z.enum(["ადმინისტრატორი", "მომხმარებელი"]),
});
export default function EditUser() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "მარიამ რაზმაძე",
      email: "test@gmail.com",
      phone: "599123123",
      location: "სატესტო მისამართი",
      role: "ადმინისტრატორი",
    },
  });
  function onSubmit(data: z.infer<typeof formSchema>) {
    console.log("submitted", data);
  }
  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">მომხმარებლის რედაქტირება</SheetTitle>

          <form id="form-rhf-demo" onSubmit={form.handleSubmit(onSubmit)}>
            <FieldGroup>
              <Controller
                name="username"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-username">
                      მომხმარებლის სახელი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-username"
                      aria-invalid={fieldState.invalid}
                      placeholder="ტესტი სახელი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="email"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-email">ელ. ფოსტა</FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-email"
                      placeholder="test@gmail.com"
                      aria-invalid={fieldState.invalid}
                      autoComplete="off"
                    />

                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="phone"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-phone">
                      ტელეფონის ნომერი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-phone"
                      aria-invalid={fieldState.invalid}
                      placeholder="599123123"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="location"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-location">
                      მისამართი
                    </FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-location"
                      aria-invalid={fieldState.invalid}
                      placeholder="სატესტო მისამართი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
              <Controller
                name="role"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <FieldLabel htmlFor="form-rhf-role">როლი</FieldLabel>
                    <Input
                      {...field}
                      id="form-rhf-role"
                      aria-invalid={fieldState.invalid}
                      placeholder="ადმინისტრატორი"
                      autoComplete="off"
                    />
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          </form>
        </SheetHeader>
      </SheetContent>
    </div>
  );
}
