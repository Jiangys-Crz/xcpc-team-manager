export function parseGrade(value: unknown): number | undefined {
  if (typeof value !== 'string' && typeof value !== 'number') return undefined
  const match = /^([1-9]\d{3})级?$/.exec(String(value).trim())
  return match ? Number(match[1]) : undefined
}

export function formatGrade(value: unknown): string {
  const grade = parseGrade(value)
  return grade === undefined ? '' : String(grade)
}

// The member list also supports partial years while a user is typing.
export function gradeFilter(value: string): string | undefined {
  const text = value.trim()
  if (/^\d{0,3}$/.test(text)) return text
  return formatGrade(text) || undefined
}
