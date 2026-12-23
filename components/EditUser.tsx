"use client";
import * as z from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller } from "react-hook-form";
import { FieldGroup, FieldLabel, Field, FieldError } from "./ui/field";
import { Input } from "./ui/input";

import { SheetContent, SheetHeader, SheetTitle } from "./ui/sheet";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "./ui/button";

const items = [
  { label: "ადმინისტრატორი", value: "admin" },
  { label: "მომხმარებელი", value: "user" },
];

const formSchema = z.object({
  username: z
    .string()
    .min(2, { message: "სახელი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს." })
    .max(50, { message: "სახელი უნდა შეიცავდეს მაქსიმუმ 50 სიმბოლოს." }),
  email: z.email({ message: "ელ. ფოსტის მისამართი არასწორია." }),
  phone: z
    .string()
    .min(9, { message: "ტელეფონის ნომერი უნდა შეიცავდეს მინიმუმ 9 სიმბოლოს." })
    .max(15, {
      message: "ტელეფონის ნომერი უნდა შეიცავდეს მაქსიმუმ 15 სიმბოლოს.",
    }),
  location: z
    .string()
    .min(2, { message: "მისამართი უნდა შეიცავდეს მინიმუმ 2 სიმბოლოს." }),
  role: z.enum(["admin", "user"], {
    message: "როლი უნდა იყოს „ადმინისტრატორი“ ან „მომხმარებელი“.",
  }),
});
export default function EditUser() {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "მარიამ რაზმაძე",
      email: "test@gmail.com",
      phone: "599123123",
      location: "სატესტო მისამართი",
      role: "admin",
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
                    <Select
                      items={items}
                      name={field.name}
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <SelectTrigger
                        id="form-rhf-role"
                        ref={field.ref}
                        onBlur={field.onBlur}
                        aria-invalid={fieldState.invalid}
                        className="w-full max-w-48"
                      >
                        <SelectValue placeholder="აირჩიეთ როლი" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectGroup>
                          <SelectLabel>როლი</SelectLabel>
                          {items.map((item) => (
                            <SelectItem key={item.value} value={item.value}>
                              {item.label}
                            </SelectItem>
                          ))}
                        </SelectGroup>
                      </SelectContent>
                    </Select>
                    {fieldState.invalid && (
                      <FieldError errors={[fieldState.error]} />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
            <Button type="submit" className="my-4">
              შენახვა
            </Button>
          </form>
        </SheetHeader>
      </SheetContent>
    </div>
  );
}
