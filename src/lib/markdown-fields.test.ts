import { describe, expect, it } from "vitest";

import { findMarkdownFields } from "./markdown-fields";

describe("findMarkdownFields", () => {
  it("finds large text fields in nested objects regardless of key name", () => {
    const input = {
      payload: {
        type: "agent_message",
        content:
          "## Title\n\n- one\n- two\n\nThis is a long markdown body with enough text to pass the minimum length threshold.",
      },
    };

    const result = findMarkdownFields(input);

    expect(result).toEqual([
      {
        path: "payload.content",
        value:
          "## Title\n\n- one\n- two\n\nThis is a long markdown body with enough text to pass the minimum length threshold.",
      },
    ]);
  });

  it("finds large text fields inside arrays", () => {
    const input = {
      events: [
        { notes: "short" },
        {
          notes:
            "This is a very long text block inside an array item that should be offered in markdown preview mode.",
        },
      ],
    };

    const result = findMarkdownFields(input);

    expect(result).toEqual([
      {
        path: "events[1].notes",
        value:
          "This is a very long text block inside an array item that should be offered in markdown preview mode.",
      },
    ]);
  });

  it("ignores short strings and non-string values", () => {
    const input = {
      message: { nested: true },
      content: "## short",
      payload: { summary: 123 },
    };

    const result = findMarkdownFields(input);

    expect(result).toEqual([]);
  });
});
