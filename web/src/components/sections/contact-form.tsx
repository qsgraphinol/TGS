"use client";

import { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  contactFormSchema,
  divisionOptions,
  inquiryTypeOptions,
  type ContactFormValues,
} from "@/lib/validations/contact";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: { inquiryType: "Request a quote" },
  });

  async function onSubmit(values: ContactFormValues) {
    setStatus("submitting");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("success");
      reset({ inquiryType: "Request a quote" });
    } catch {
      setStatus("error");
    }
  }

  return (
    <div className="rounded-[20px] border border-line bg-card p-7 sm:p-9">
      {status === "success" ? (
        <div
          role="status"
          className="mb-5 flex items-start gap-3 rounded-2xl bg-forest px-6 py-5 text-sm text-white"
        >
          <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-[oklch(0.8_0.12_140)]" aria-hidden="true" />
          <p>
            Thanks — your inquiry has been <b className="text-[oklch(0.8_0.12_140)]">captured</b>. It routes
            to the relevant division and our export desk. We respond within one business day.
          </p>
        </div>
      ) : null}
      {status === "error" ? (
        <div role="alert" className="mb-5 rounded-2xl bg-accent/10 px-6 py-5 text-sm text-accent-d">
          Something went wrong sending your inquiry. Please try again, or email{" "}
          <a href="mailto:hello@tgs.example" className="font-semibold underline">
            hello@tgs.example
          </a>
          .
        </div>
      ) : null}

      <h2 className="mb-2 font-serif text-[30px] font-light text-ink">Send an inquiry</h2>
      <p className="mb-6 text-[15px] text-soft">Fields marked * are required.</p>

      <form noValidate onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 gap-4.5 sm:grid-cols-2">
        <div>
          <Label htmlFor="fullName">Full name *</Label>
          <Input
            id="fullName"
            placeholder="Your name"
            aria-invalid={!!errors.fullName}
            aria-describedby={errors.fullName ? "fullName-error" : undefined}
            {...register("fullName")}
          />
          {errors.fullName ? (
            <p id="fullName-error" className="mt-1.5 text-xs text-accent-d">
              {errors.fullName.message}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="company">Company / organisation</Label>
          <Input id="company" placeholder="Company" {...register("company")} />
        </div>

        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            placeholder="you@company.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            {...register("email")}
          />
          {errors.email ? (
            <p id="email-error" className="mt-1.5 text-xs text-accent-d">
              {errors.email.message}
            </p>
          ) : null}
        </div>

        <div>
          <Label htmlFor="country">Country</Label>
          <Input id="country" placeholder="Country" {...register("country")} />
        </div>

        <div>
          <Label htmlFor="division">Division of interest *</Label>
          <Controller
            name="division"
            control={control}
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="division" aria-invalid={!!errors.division}>
                  <SelectValue placeholder="Select…" />
                </SelectTrigger>
                <SelectContent>
                  {divisionOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
          {errors.division ? <p className="mt-1.5 text-xs text-accent-d">{errors.division.message}</p> : null}
        </div>

        <div>
          <Label htmlFor="inquiryType">Inquiry type</Label>
          <Controller
            name="inquiryType"
            control={control}
            defaultValue="Request a quote"
            render={({ field }) => (
              <Select value={field.value} onValueChange={field.onChange}>
                <SelectTrigger id="inquiryType">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {inquiryTypeOptions.map((opt) => (
                    <SelectItem key={opt} value={opt}>
                      {opt}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          />
        </div>

        <div className="sm:col-span-2">
          <Label htmlFor="message">Your project / message *</Label>
          <Textarea
            id="message"
            placeholder="Tell us about the project — products, quantities, timelines, destination…"
            aria-invalid={!!errors.message}
            aria-describedby={errors.message ? "message-error" : undefined}
            {...register("message")}
          />
          {errors.message ? (
            <p id="message-error" className="mt-1.5 text-xs text-accent-d">
              {errors.message.message}
            </p>
          ) : null}
        </div>

        <div className="sm:col-span-2">
          <Button type="submit" disabled={status === "submitting"}>
            {status === "submitting" ? "Sending…" : "Send inquiry"}
            <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Button>
        </div>
      </form>
    </div>
  );
}
