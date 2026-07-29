export function resolveText(value: unknown): string {
  if (typeof value === "string") return value;
  if (value && typeof value === "object" && "path" in value)
    return String((value as { path: string }).path);
  return String(value ?? "");
}

export const COLORS = [
  "#66fcf1", // Cyan
  "#4facfe", // Bright blue
  "#b983ff", // Lavender/violet
  "#ff7e67", // Coral
  "#00f2fe", // Electric cyan
  "#fbc2eb", // Pink
  "#a18cd1", // Purple
];
