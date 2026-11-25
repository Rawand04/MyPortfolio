"use client";

import { useForm } from "@tanstack/react-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { InputGroup, InputGroupTextarea } from "@/components/ui/input-group";
import { Send } from "lucide-react";
import { cn } from "cn";
import { useTranslation } from "react-i18next";
import { contactFormContent } from "@/lib/content";


const formSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 5 characters.")
    .max(32, "Name must be at most 32 characters."),
  email: z.email(),
  message: z
    .string()
    .min(20, "Description must be at least 20 characters.")
    .max(100, "Description must be at most 100 characters."),
  roleType: z.string(),
});

export function ContactForm({ className }: { className: string }) {
  const { t } = useTranslation("common");
  const form = useForm({
    defaultValues: {
      name: "",
      email: "",
      message: "",
      roleType: "",
    },
    validators: {
      onSubmit: formSchema,
    },
    onSubmit: async ({ value }) => {
      try {
        const res = await fetch("https://formspree.io/f/xzeraebb", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(value),
        });

        if (!res.ok) {
          throw new Error("Failed to send");
        }

        toast.success("Message sent successfully!");
        form.reset();
      } catch (error) {
        toast.error("Something went wrong, please try again");
      }
    },
  });

  return (
    <Card
      className={cn(
        `w-full rounded-[2.5rem] px-5 py-8 elevate-float glass`,
        className,
      )}
    >
      <CardHeader>
        <CardTitle className="text-sm text-muted-foreground font-light">
          {t(contactFormContent.title)}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form
          className="space-y-5"
          id="contact"
          onSubmit={(e) => {
            e.preventDefault();
            form.handleSubmit();
          }}
        >
          <form.Subscribe selector={(state) => state.values.roleType}>
            {(roleType) => (
              <div className="flex flex-wrap gap-2">
                {contactFormContent.roles.map((role) => (
                  <Button
                    key={role.value}
                    type="button"
                    variant={roleType === role.value ? "default" : "secondary"}
                    size="sm"
                    onClick={() => form.setFieldValue("roleType", role.value)}
                    className="hover:translate-y-0 active:not-aria-[haspopup]:translate-y-0 transition-none"
                  >
                    {t(role.label)}
                  </Button>
                ))}
              </div>
            )}
          </form.Subscribe>
          <FieldGroup className="grid gap-3 sm:grid-cols-2">
            <form.Field
              name="name"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid} className="w-full">
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder={t(contactFormContent.namePlaceholder)}
                      autoComplete="off"
                      className="px-5! py-4! rounded-2xl! h-auto text-[15px]! bg-background/60!"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
            <form.Field
              name="email"
              children={(field) => {
                const isInvalid =
                  field.state.meta.isTouched && !field.state.meta.isValid;
                return (
                  <Field data-invalid={isInvalid} className="w-full">
                    <Input
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      aria-invalid={isInvalid}
                      placeholder={t(contactFormContent.emailPlaceholder)}
                      autoComplete="off"
                      className="px-5! py-4! rounded-2xl! h-auto text-[15px]! bg-background/60!"
                    />
                    {isInvalid && (
                      <FieldError errors={field.state.meta.errors} />
                    )}
                  </Field>
                );
              }}
            />
          </FieldGroup>

          <form.Field
            name="message"
            children={(field) => {
              const isInvalid =
                field.state.meta.isTouched && !field.state.meta.isValid;
              return (
                <Field data-invalid={isInvalid}>
                  <InputGroup>
                    <InputGroupTextarea
                      id={field.name}
                      name={field.name}
                      value={field.state.value}
                      onBlur={field.handleBlur}
                      onChange={(e) => field.handleChange(e.target.value)}
                      placeholder={t(contactFormContent.messagePlaceholder)}
                      rows={8}
                      className="px-5! resize-none min-h-36 py-4! rounded-2xl! h-auto text-[15px]! bg-background/60!"
                      aria-invalid={isInvalid}
                    />
                  </InputGroup>

                  {isInvalid && <FieldError errors={field.state.meta.errors} />}
                </Field>
              );
            }}
          />
        </form>
      </CardContent>
      <CardFooter>
        <Field orientation="horizontal">
          <Button
            type="submit"
            variant="primary"
            form="contact"
            className="w-full"
          >
            {t(contactFormContent.submit)} <Send />
          </Button>
        </Field>
      </CardFooter>
    </Card>
  );
}
