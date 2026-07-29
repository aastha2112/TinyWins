export const PASSWORD_RULES = [
  { label: "an uppercase letter (A–Z)", test: (pw: string) => /[A-Z]/.test(pw) },
  { label: "a lowercase letter (a–z)", test: (pw: string) => /[a-z]/.test(pw) },
  { label: "a special symbol (!@#$%^&*)", test: (pw: string) => /[!@#$%^&*(),.?":{}|<>]/.test(pw) },
  { label: "at least 6 characters", test: (pw: string) => pw.length >= 6 },
] as const

export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isPasswordValid(pw: string): boolean {
  return PASSWORD_RULES.every((rule) => rule.test(pw))
}

export function getPasswordHint(pw: string): { text: string; passed: boolean } {
  if (pw.length === 0) return { text: "", passed: false }
  const firstUnmet = PASSWORD_RULES.find((rule) => !rule.test(pw))
  if (!firstUnmet) return { text: "Password looks good!", passed: true }
  return { text: `Add ${firstUnmet.label}`, passed: false }
}
