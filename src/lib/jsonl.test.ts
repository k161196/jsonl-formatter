import { describe, expect, it } from "vitest";

import { parseJsonl } from "./jsonl";

describe("parseJsonl", () => {
  it("parses and formats valid jsonl lines", () => {
    const result = parseJsonl('{"name":"kiran"}\n[1,2,3]');

    expect(result.isValid).toBe(true);
    expect(result.validLineCount).toBe(2);
    expect(result.invalidLineCount).toBe(0);
    expect(result.entries[0]?.formatted).toBe('{\n  "name": "kiran"\n}');
    expect(result.entries[1]?.formatted).toBe("[\n  1,\n  2,\n  3\n]");
  });

  it("allows trailing newline", () => {
    const result = parseJsonl('{"ok":true}\n');

    expect(result.isValid).toBe(true);
    expect(result.entries).toHaveLength(1);
    expect(result.entries[0]?.lineNumber).toBe(1);
  });

  it("marks empty middle line invalid", () => {
    const result = parseJsonl('{"ok":true}\n\n{"ok":false}');

    expect(result.isValid).toBe(false);
    expect(result.invalidLineCount).toBe(1);
    expect(result.entries[1]?.lineNumber).toBe(2);
    expect(result.entries[1]?.valid).toBe(false);
  });

  it("handles CRLF line endings", () => {
    const result = parseJsonl('{"ok":true}\r\n{"count":2}\r\n');

    expect(result.isValid).toBe(true);
    expect(result.entries).toHaveLength(2);
    expect(result.entries[1]?.formatted).toBe('{\n  "count": 2\n}');
  });

  it("returns line-specific parse errors", () => {
    const result = parseJsonl('{"ok":true}\n{"bad":}');

    expect(result.isValid).toBe(false);
    expect(result.invalidLineCount).toBe(1);
    expect(result.entries[1]?.lineNumber).toBe(2);
    expect(result.entries[1]?.error).toBeTruthy();
  });
});
