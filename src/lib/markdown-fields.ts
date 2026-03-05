export type MarkdownField = {
  path: string;
  value: string;
};

const LARGE_TEXT_MIN_LENGTH = 80;

function isLargeText(value: string): boolean {
  return value.trim().length >= LARGE_TEXT_MIN_LENGTH;
}

export function findMarkdownFields(input: unknown): MarkdownField[] {
  const output: MarkdownField[] = [];

  const visit = (value: unknown, path: string) => {
    if (typeof value === "string") {
      if (path && isLargeText(value)) {
        output.push({ path, value });
      }
      return;
    }

    if (Array.isArray(value)) {
      value.forEach((item, index) => {
        const nextPath = `${path}[${index}]`;
        visit(item, nextPath);
      });
      return;
    }

    if (typeof value !== "object" || value === null) {
      return;
    }

    Object.entries(value).forEach(([key, child]) => {
      const nextPath = path ? `${path}.${key}` : key;
      visit(child, nextPath);
    });
  };

  visit(input, "");

  return output;
}
