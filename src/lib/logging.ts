type LogFields = Record<string, unknown>;

const REDACTED_KEYS = new Set([
  "password",
  "passwordHash",
  "email",
  "line1",
  "line2",
  "postalCode",
  "token",
  "secret",
  "authorization",
  "cookie",
]);

function redact(fields: LogFields): LogFields {
  const output: LogFields = {};
  for (const [key, value] of Object.entries(fields)) {
    output[key] = REDACTED_KEYS.has(key.toLowerCase()) ? "[REDACTED]" : value;
  }
  return output;
}

export function logInfo(message: string, fields: LogFields = {}): void {
  console.info(JSON.stringify({ level: "info", message, ...redact(fields) }));
}

export function logError(message: string, fields: LogFields = {}): void {
  console.error(JSON.stringify({ level: "error", message, ...redact(fields) }));
}
