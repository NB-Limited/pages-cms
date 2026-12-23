import { z } from "zod";

/**
 * A string schema with separate messages for a missing value and a wrong type.
 */
const requiredString = (requiredMessage: string, typeMessage: string) =>
  z.string({
    error: (issue) => (issue.input === undefined ? requiredMessage : typeMessage),
  });

const getTypeName = (value: unknown) => {
  if (value === null) return "null";
  if (Array.isArray(value)) return "array";
  if (value instanceof Date) return "date";
  if (Number.isNaN(value)) return "nan";
  return typeof value;
};

/**
 * Default messages for issues whose schema sets none. They are shown in the
 * settings editor, the entry form and API errors, and keep the Zod 3 wording.
 */
const defaultMessages: z.core.$ZodErrorMap = (issue) => {
  switch (issue.code) {
    case "invalid_type":
      return issue.input === undefined
        ? "Required"
        : `Expected ${issue.expected === "record" ? "object" : issue.expected}, received ${getTypeName(issue.input)}`;
    case "invalid_value":
      return issue.values.length === 1
        ? `Invalid literal value, expected ${JSON.stringify(issue.values[0])}`
        : undefined;
    case "invalid_union":
      return "options" in issue && Array.isArray(issue.options)
        ? `Invalid discriminator value. Expected ${issue.options.map((option) => `'${String(option)}'`).join(" | ")}`
        : undefined;
    case "too_small":
      return issue.origin === "array"
        ? `Array must contain at least ${issue.minimum} element(s)`
        : undefined;
    case "too_big":
      return issue.origin === "array"
        ? `Array must contain at most ${issue.maximum} element(s)`
        : undefined;
    case "unrecognized_keys":
      return `Unrecognized key(s) in object: ${issue.keys.map((key) => `'${key}'`).join(", ")}`;
    default:
      return undefined;
  }
};

export { defaultMessages, requiredString };
