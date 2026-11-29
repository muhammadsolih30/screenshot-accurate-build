import { createServerFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { contactSchema } from "./contact-schema";
// Intentionally public, write-only intake. Personal data is never returned.
export const submitContact = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => contactSchema.parse(input))
  .handler(async ({ data }) => {
    const address = getRequestHeader("cf-connecting-ip") ?? "unknown";
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(address));
    const rateKey = Array.from(new Uint8Array(digest), (v) => v.toString(16).padStart(2, "0")).join(
      "",
    );
    const { supabaseAdmin } = await import("@/integrations/supabase/client.server");
    const { data: receipt, error } = await supabaseAdmin.rpc("submit_contact_request", {
      p_name: data.name,
      p_phone: data.phone,
      p_message: data.message,
      p_rate_key: rateKey,
    });
    if (error) {
      if (error.message.includes("RATE_LIMIT"))
        return { success: false, reason: "rate_limit" as const };
      console.error("Contact intake failed", error.code);
      return { success: false, reason: "unavailable" as const };
    }
    return { success: true, receipt };
  });
