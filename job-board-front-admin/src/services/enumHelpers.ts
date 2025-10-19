export function getEnumLabel(enumObj: any, value: number): string {
  return enumObj[value] || "UNKNOWN"
}
