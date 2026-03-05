export type JsonlEntry = {
  lineNumber: number;
  raw: string;
  valid: boolean;
  parsed: unknown | null;
  formatted: string | null;
  error: string | null;
};

export type JsonlParseResult = {
  entries: JsonlEntry[];
  validLineCount: number;
  invalidLineCount: number;
  isValid: boolean;
};

export function parseJsonl(input: string): JsonlParseResult {
  const lines = input.split("\n");
  const entries: JsonlEntry[] = [];

  let validLineCount = 0;
  let invalidLineCount = 0;

  for (let index = 0; index < lines.length; index += 1) {
    const lineNumber = index + 1;
    const isLastLine = index === lines.length - 1;
    const normalizedLine = lines[index]?.replace(/\r$/, "") ?? "";

    if (normalizedLine === "" && isLastLine) {
      continue;
    }

    try {
      const parsed = JSON.parse(normalizedLine);
      entries.push({
        lineNumber,
        raw: normalizedLine,
        valid: true,
        parsed,
        formatted: JSON.stringify(parsed, null, 2),
        error: null,
      });
      validLineCount += 1;
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Unknown parse error";

      entries.push({
        lineNumber,
        raw: normalizedLine,
        valid: false,
        parsed: null,
        formatted: null,
        error: message,
      });
      invalidLineCount += 1;
    }
  }

  return {
    entries,
    validLineCount,
    invalidLineCount,
    isValid: invalidLineCount === 0,
  };
}
