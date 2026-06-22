import type { CallbackRequest } from "./types";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8080/api";

export async function submitCallbackRequest(
  data: CallbackRequest
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await fetch(`${API_BASE_URL}/callbacks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      const error = await response.json().catch(() => ({}));
      return {
        success: false,
        message: (error as { message?: string }).message ?? "Failed to submit request",
      };
    }

    return { success: true, message: "We'll call you back shortly!" };
  } catch {
    return {
      success: false,
      message: "Backend unavailable. Please try again later or call us directly.",
    };
  }
}
