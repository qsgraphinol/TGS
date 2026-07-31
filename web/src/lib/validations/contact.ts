import { z } from "zod";

export const divisionOptions = [
  "Better Sisal Initiative — décor",
  "Culinary Guild — food supply",
  "Elite Fenestration — systems",
  "More than one division",
  "Not sure yet",
] as const;

export const inquiryTypeOptions = [
  "Request a quote",
  "Product / specification question",
  "Custom & contract work",
  "Export & distribution",
  "General enquiry",
] as const;

export const contactFormSchema = z.object({
  fullName: z.string().trim().min(1, "Full name is required.").max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  email: z.string().trim().min(1, "Email is required.").email("Enter a valid email address."),
  country: z.string().trim().max(80).optional().or(z.literal("")),
  division: z.enum(divisionOptions, {
    message: "Please select a division of interest.",
  }),
  inquiryType: z.enum(inquiryTypeOptions),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more — at least 10 characters.")
    .max(4000),
});

export type ContactFormValues = z.infer<typeof contactFormSchema>;
