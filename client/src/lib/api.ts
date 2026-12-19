import type { ContactPayload, ContactResponse } from "../types";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

export async function submitContactEnquiry(
  payload: ContactPayload
): Promise<ContactResponse> {
  const endpoint = `${API_BASE_URL}/api/contact`;

  const response = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  let data: ContactResponse | null = null;
  try {
    data = (await response.json()) as ContactResponse;
  } catch {
    data = null;
  }

  if (!response.ok) {
    return {
      ok: false,
      message:
        data?.message ||
        "We couldn't submit your enquiry right now. Please try again or email Ashutosh directly.",
      errors: data?.errors,
    };
  }

  return (
    data ?? {
      ok: true,
      message: "Thanks for reaching out! Your message has been received.",
    }
  );
}
