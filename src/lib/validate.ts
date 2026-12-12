export type Enquiry = { name: string; email: string; phone: string; subject: string; message: string };
export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

/** Shared by the browser form and the server route */
export function validate(v: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  const len = (s: string) => s.trim().length;
  if (len(v.name) < 2 || len(v.name) > 80) e.name = "Enter your full name.";
  if (!/^[^\s@<>,;"]+@[^\s@<>,;"]+\.[^\s@<>,;"]{2,}$/.test(v.email.trim()) || v.email.length > 120) e.email = "Enter an email address like name@example.com.";
  const digits = v.phone.replace(/\D/g, "").length;
  if (!/^[\d\s+()-]+$/.test(v.phone.trim()) || digits < 7 || digits > 15) e.phone = "Enter a phone number with 7 to 15 digits.";
  if (len(v.subject) < 3 || len(v.subject) > 120) e.subject = "Add a subject of 3 to 120 characters.";
  if (len(v.message) < 10 || len(v.message) > 3000) e.message = "Write a message of 10 to 3000 characters.";
  return e;
}
