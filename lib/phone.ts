export type PhoneCountry = "CA" | "IN";

export const phoneCountries: Record<
  PhoneCountry,
  {
    label: string;
    dialCode: string;
    placeholder: string;
    /** Valid 10-digit national number. */
    pattern: RegExp;
    error: string;
  }
> = {
  CA: {
    label: "🇨🇦 Canada (+1)",
    dialCode: "1",
    placeholder: "(604) 555-1234",
    pattern: /^[2-9]\d{9}$/,
    error: "Enter a valid 10-digit Canadian number.",
  },
  IN: {
    label: "🇮🇳 India (+91)",
    dialCode: "91",
    placeholder: "98765 43210",
    pattern: /^[6-9]\d{9}$/,
    error: "Enter a valid 10-digit Indian mobile number.",
  },
};

export function isPhoneCountry(value: unknown): value is PhoneCountry {
  return value === "CA" || value === "IN";
}

/** India for visitors whose browser is on Indian time, otherwise Canada. */
export function detectPhoneCountry(): PhoneCountry {
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return tz === "Asia/Kolkata" || tz === "Asia/Calcutta" ? "IN" : "CA";
  } catch {
    return "CA";
  }
}

/**
 * Strips formatting and any country prefix. A +91/91 (12 digits) or +1/1
 * (11 digits) prefix overrides the selected country; `prefixed` is true when
 * the digits were rewritten so the caller can update the input.
 */
export function parsePhone(
  raw: string,
  country: PhoneCountry
): { country: PhoneCountry; national: string; prefixed: boolean } {
  // Anything other than digits left after this (e.g. letters) fails validation.
  const cleaned = raw.replace(/[\s\-().]/g, "").replace(/^\+/, "");
  if (/^91\d{10}$/.test(cleaned)) {
    return { country: "IN", national: cleaned.slice(2), prefixed: true };
  }
  if (/^1\d{10}$/.test(cleaned)) {
    return { country: "CA", national: cleaned.slice(1), prefixed: true };
  }
  if (country === "IN" && /^0\d{10}$/.test(cleaned)) {
    return { country, national: cleaned.slice(1), prefixed: true };
  }
  return { country, national: cleaned, prefixed: false };
}

/** E.164 (+16045551234 / +919876543210), or null if invalid for the country. */
export function toE164(national: string, country: PhoneCountry): string | null {
  const { dialCode, pattern } = phoneCountries[country];
  return pattern.test(national) ? `+${dialCode}${national}` : null;
}

/** Server-side check of an already-normalized E.164 number. */
export function isValidE164(phone: string, country: PhoneCountry): boolean {
  const { dialCode } = phoneCountries[country];
  return (
    phone.startsWith(`+${dialCode}`) &&
    toE164(phone.slice(dialCode.length + 1), country) === phone
  );
}
