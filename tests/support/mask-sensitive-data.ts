const authorizationField = /(["']?authorization["']?\s*[:=]\s*)(?:(?:bearer|basic)\s+)?("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,;}]+)/gi;
const sensitiveField = /(["']?(?:password|passwd|secret|access[_-]?token|refresh[_-]?token|client[_-]?secret|api[_-]?key|token|email|phone)["']?\s*[:=]\s*)("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|[^\s,;}]+)/gi;

export function maskSensitiveData(logText: string): string {
  const withMaskedAuthorization = logText.replace(
    authorizationField,
    (match, field: string, value: string) => `${field}${maskValue(value)}`,
  );

  return withMaskedAuthorization.replace(
    sensitiveField,
    (match, field: string, value: string) => `${field}${maskValue(value)}`,
  );
}

function maskValue(value: string): string {
  if (value.startsWith('"') && value.endsWith('"')) {
    return '"***"';
  }
  if (value.startsWith("'") && value.endsWith("'")) {
    return "'***'";
  }
  return '***';
}
