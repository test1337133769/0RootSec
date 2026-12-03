import { z } from "zod";

const optionalUrlSchema = z
  .string()
  .trim()
  .max(300)
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "Please enter a valid http:// or https:// URL." }
  )
  .optional()
  .default("");

export const contactSchema = z.object({
  fullName: z.string().trim().min(2, "Full name is required.").max(120),
  businessEmail: z.string().trim().email("Valid business email is required.").max(160),
  company: z.string().trim().min(2, "Company name is required.").max(140),
  jobTitle: z.string().trim().min(2, "Job title is required.").max(120),
  websiteUrl: optionalUrlSchema,
  serviceInterested: z.string().trim().min(2, "Please select a service.").max(120),
  projectDescription: z
    .string()
    .trim()
    .min(20, "Please provide at least 20 characters describing your inquiry.")
    .max(3000),
  preferredContactMethod: z.enum(["Email", "Video Call", "Phone"]),
  consentAccepted: z.literal(true, {
    error: "You must accept the privacy notice to submit this inquiry.",
  }),
  // Honeypot anti-spam field — must remain empty
  hpField: z.string().max(0).optional().default(""),
});

export const assessmentSchema = z.object({
  organizationName: z.string().trim().min(2, "Organization name is required.").max(160),
  contactName: z.string().trim().min(2, "Contact name is required.").max(120),
  contactEmail: z.string().trim().email("Valid business email is required.").max(160),
  contactPhone: z.string().trim().max(40).optional().default(""),
  assessmentType: z.string().trim().min(2, "Please select an assessment type.").max(120),
  numberOfAssets: z.string().trim().min(1, "Please specify estimated asset count.").max(60),
  applicationType: z.string().trim().min(2, "Please specify application or environment type.").max(120),
  desiredTimeline: z.string().trim().min(2, "Please select a desired timeline.").max(80),
  scopeDescription: z
    .string()
    .trim()
    .min(25, "Please describe the target scope (at least 25 characters).")
    .max(4000),
  additionalRequirements: z.string().trim().max(2000).optional().default(""),
  authorizationConfirmed: z.literal(true, {
    error: "You must confirm ownership or explicit authorization for the submitted assets.",
  }),
  // Honeypot anti-spam field — must remain empty
  hpField: z.string().max(0).optional().default(""),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type AssessmentInput = z.infer<typeof assessmentSchema>;
