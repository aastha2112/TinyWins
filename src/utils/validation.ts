export const PASSWORD_RULES = [
  { label: "At least 6 characters", test: (pw: string) => pw.length >= 6 },
  { label: "One uppercase letter (A-Z)", test: (pw: string) => /[A-Z]/.test(pw) },
  { label: "One lowercase letter (a-z)", test: (pw: string) => /[a-z]/.test(pw) },
  { label: "One special symbol (!@#$%^&*)", test: (pw: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pw) },
] as const

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isPasswordValid(pw: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(pw))
}
