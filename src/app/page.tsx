"use client";

import {
  type ReactNode,
  useDeferredValue,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ReactMarkdown from "react-markdown";

import { GoogleAdSlot } from "@/components/google-ad-slot";
import { getAdSenseClient, getAdSlotId } from "@/lib/google-ads";
import { findMarkdownFields } from "@/lib/markdown-fields";
import { parseJsonl } from "@/lib/jsonl";
import styles from "./page.module.css";

const SAMPLE_JSONL = `{"id":1,"name":"Alpha","active":true,"payload":{"type":"agent_message","message":"## Weekly Update\\n\\n- shipped jsonl formatter\\n- added markdown popup\\n- improved hover behavior\\n\\nUse this sample to test markdown preview from large text values."}}
{"id":2,"name":"Beta","notes":"### QA Notes\\n\\n1. Hover long value text\\n2. Click View Markdown\\n3. Verify popup rendering\\n\\nThis note is intentionally long to trigger markdown preview."}`;

const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "JSONL Formatter",
  description: "Validate JSONL and format each line as pretty JSON.",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "Any",
};

const adSenseClient = getAdSenseClient(
  process.env.NEXT_PUBLIC_GOOGLE_ADSENSE_CLIENT,
);
const topAdSlot = getAdSlotId(process.env.NEXT_PUBLIC_GOOGLE_AD_SLOT_TOP);
const bottomAdSlot = getAdSlotId(
  process.env.NEXT_PUBLIC_GOOGLE_AD_SLOT_BOTTOM,
);

function JsonInteractiveView({
  value,
  markdownMap,
  onViewMarkdown,
}: {
  value: unknown;
  markdownMap: Map<string, string>;
  onViewMarkdown: (path: string, content: string) => void;
}) {
  const lines: ReactNode[] = [];
  let lineId = 0;
  const hideTimeoutRef = useRef<number | null>(null);
  const [floatingControl, setFloatingControl] = useState<{
    path: string;
    content: string;
    x: number;
    y: number;
  } | null>(null);

  useEffect(() => {
    return () => {
      if (hideTimeoutRef.current !== null) {
        window.clearTimeout(hideTimeoutRef.current);
      }
    };
  }, []);

  const clearHideTimer = () => {
    if (hideTimeoutRef.current !== null) {
      window.clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
  };

  const showFloatingControl = (
    event: React.MouseEvent<HTMLElement>,
    path: string,
    content: string,
  ) => {
    clearHideTimer();

    const desiredX = event.clientX + 14;
    const desiredY = event.clientY + 14;
    const maxX = window.innerWidth - 150;
    const maxY = window.innerHeight - 42;

    setFloatingControl({
      path,
      content,
      x: Math.max(8, Math.min(desiredX, maxX)),
      y: Math.max(8, Math.min(desiredY, maxY)),
    });
  };

  const scheduleHideFloatingControl = () => {
    clearHideTimer();
    hideTimeoutRef.current = window.setTimeout(() => {
      setFloatingControl(null);
    }, 140);
  };

  const keyNode = (key: string) => (
    <span className={styles.jsonKey}>{JSON.stringify(key)}</span>
  );

  const pushLine = (
    depth: number,
    content: ReactNode,
    isLast: boolean,
    keyHint: string,
  ) => {
    lines.push(
      <div
        key={`${keyHint}-${lineId++}`}
        className={styles.jsonLine}
        style={{ paddingLeft: `${depth * 1.1}rem` }}
      >
        {content}
        {!isLast ? <span className={styles.jsonPunc}>,</span> : null}
      </div>,
    );
  };

  const renderValue = (
    node: unknown,
    path: string,
    depth: number,
    isLast: boolean,
    keyName?: string,
  ) => {
    const prefix = keyName ? (
      <>
        {keyNode(keyName)}
        <span className={styles.jsonPunc}>: </span>
      </>
    ) : null;

    if (node === null || typeof node !== "object") {
      const markdownContent = markdownMap.get(path);
      const valueNode = (
        <span className={styles.jsonValue}>{JSON.stringify(node)}</span>
      );

      pushLine(
        depth,
        <>
          {prefix}
          {markdownContent ? (
            <span
              className={styles.jsonValueWrap}
              onMouseEnter={(event) =>
                showFloatingControl(event, path, markdownContent)
              }
              onMouseLeave={scheduleHideFloatingControl}
            >
              {valueNode}
            </span>
          ) : (
            valueNode
          )}
        </>,
        isLast,
        path || "root",
      );
      return;
    }

    if (Array.isArray(node)) {
      if (node.length === 0) {
        pushLine(
          depth,
          <>
            {prefix}
            <span className={styles.jsonPunc}>[]</span>
          </>,
          isLast,
          path || "root",
        );
        return;
      }

      pushLine(
        depth,
        <>
          {prefix}
          <span className={styles.jsonPunc}>[</span>
        </>,
        true,
        `${path || "root"}-open`,
      );

      node.forEach((item, index) => {
        const childPath = path ? `${path}[${index}]` : `[${index}]`;
        renderValue(item, childPath, depth + 1, index === node.length - 1);
      });

      pushLine(
        depth,
        <span className={styles.jsonPunc}>]</span>,
        isLast,
        `${path || "root"}-close`,
      );
      return;
    }

    const entries = Object.entries(node);

    if (entries.length === 0) {
      pushLine(
        depth,
        <>
          {prefix}
          <span className={styles.jsonPunc}>{"{}"}</span>
        </>,
        isLast,
        path || "root",
      );
      return;
    }

    pushLine(
      depth,
      <>
        {prefix}
        <span className={styles.jsonPunc}>{"{"}</span>
      </>,
      true,
      `${path || "root"}-open`,
    );

    entries.forEach(([entryKey, entryValue], index) => {
      const childPath = path ? `${path}.${entryKey}` : entryKey;
      renderValue(
        entryValue,
        childPath,
        depth + 1,
        index === entries.length - 1,
        entryKey,
      );
    });

    pushLine(
      depth,
      <span className={styles.jsonPunc}>{"}"}</span>,
      isLast,
      `${path || "root"}-close`,
    );
  };

  renderValue(value, "", 0, true);

  return (
    <div className={styles.jsonPreview}>
      {lines}
      {floatingControl ? (
        <button
          type="button"
          className={styles.floatingMarkdownButton}
          style={{ left: `${floatingControl.x}px`, top: `${floatingControl.y}px` }}
          onMouseEnter={clearHideTimer}
          onMouseLeave={scheduleHideFloatingControl}
          onClick={() =>
            onViewMarkdown(floatingControl.path, floatingControl.content)
          }
        >
          View Markdown
        </button>
      ) : null}
    </div>
  );
}

export default function Home() {
  const [input, setInput] = useState("");
  const [expandedLines, setExpandedLines] = useState<Set<number>>(new Set());
  const [activeMarkdown, setActiveMarkdown] = useState<{
    title: string;
    content: string;
  } | null>(null);
  const deferredInput = useDeferredValue(input);
  const result = useMemo(() => parseJsonl(deferredInput), [deferredInput]);
  const hasInput = deferredInput.trim().length > 0;

  const toggleLine = (lineNumber: number) => {
    setExpandedLines((prev) => {
      const next = new Set(prev);
      if (next.has(lineNumber)) {
        next.delete(lineNumber);
      } else {
        next.add(lineNumber);
      }
      return next;
    });
  };

  const applySample = () => {
    setInput(SAMPLE_JSONL);
    setExpandedLines(new Set());
    setActiveMarkdown(null);
  };

  const clearAll = () => {
    setInput("");
    setExpandedLines(new Set());
    setActiveMarkdown(null);
  };

  return (
    <main className={styles.page}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }}
      />

      <header className={styles.header}>
        <p className={styles.kicker}>JSONL Formatter</p>
        <h1>Validate and format JSON Lines.</h1>
        <p className={styles.subtitle}>
          Paste JSONL on the left. See per-line formatted JSON on the right.
        </p>
      </header>

      {adSenseClient && topAdSlot ? (
        <section className={styles.adContainer} aria-label="Sponsored">
          <GoogleAdSlot adClient={adSenseClient} adSlot={topAdSlot} />
        </section>
      ) : null}

      <section className={styles.toolbar}>
        <button type="button" onClick={applySample}>
          Sample
        </button>
        <button type="button" onClick={clearAll}>
          Clear
        </button>

        <div className={styles.summary} aria-live="polite">
          {hasInput ? (
            <>
              <strong>{result.isValid ? "Valid JSONL" : "Invalid JSONL"}</strong>
              <span>
                {result.validLineCount} valid · {result.invalidLineCount} invalid
              </span>
            </>
          ) : (
            <span>Waiting for input</span>
          )}
        </div>
      </section>

      <section className={styles.panes}>
        <article className={styles.pane}>
          <h2>Input JSONL</h2>
          <textarea
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder='{"event":"signup","user_id":101}\n{"event":"purchase","amount":49.99}'
            spellCheck={false}
            aria-label="JSONL input editor"
          />
        </article>

        <article className={styles.pane}>
          <h2>Formatted Output</h2>
          {!hasInput ? (
            <p className={styles.empty}>
              Add JSONL lines in the left pane to validate and format.
            </p>
          ) : (
            <div className={styles.outputList}>
              {result.entries.map((entry) => {
                const markdownMap = new Map(
                  entry.valid && entry.parsed !== null
                    ? findMarkdownFields(entry.parsed).map((field) => [
                        field.path,
                        field.value,
                      ])
                    : [],
                );

                return (
                  <section
                    key={`${entry.lineNumber}-${entry.raw}`}
                    className={`${styles.outputCard} ${
                      entry.valid ? styles.valid : styles.invalid
                    }`}
                  >
                    <header>
                      <h3>Line {entry.lineNumber}</h3>
                      <div className={styles.headerActions}>
                        <span className={styles.status}>
                          {entry.valid ? "Valid" : "Invalid"}
                        </span>
                        <button
                          type="button"
                          className={styles.toggle}
                          onClick={() => toggleLine(entry.lineNumber)}
                        >
                          {expandedLines.has(entry.lineNumber)
                            ? "Minimize"
                            : "Expand"}
                        </button>
                      </div>
                    </header>
                    {expandedLines.has(entry.lineNumber) ? (
                      entry.valid ? (
                        <JsonInteractiveView
                          value={entry.parsed}
                          markdownMap={markdownMap}
                          onViewMarkdown={(path, content) =>
                            setActiveMarkdown({
                              title: `Line ${entry.lineNumber} • ${path}`,
                              content,
                            })
                          }
                        />
                      ) : (
                        <>
                          <p>{entry.error}</p>
                          <pre>{entry.raw || "(empty line)"}</pre>
                        </>
                      )
                    ) : null}
                  </section>
                );
              })}
            </div>
          )}
        </article>
      </section>

      {adSenseClient && bottomAdSlot ? (
        <section className={styles.adContainer} aria-label="Sponsored">
          <GoogleAdSlot adClient={adSenseClient} adSlot={bottomAdSlot} />
        </section>
      ) : null}

      {activeMarkdown ? (
        <div
          className={styles.modalBackdrop}
          role="dialog"
          aria-modal="true"
          aria-label="Markdown preview dialog"
          onClick={() => setActiveMarkdown(null)}
        >
          <div
            className={styles.modal}
            onClick={(event) => event.stopPropagation()}
          >
            <header className={styles.modalHeader}>
              <h2>{activeMarkdown.title}</h2>
              <button type="button" onClick={() => setActiveMarkdown(null)}>
                Close
              </button>
            </header>
            <article className={styles.markdownPreview}>
              <ReactMarkdown>{activeMarkdown.content}</ReactMarkdown>
            </article>
          </div>
        </div>
      ) : null}
    </main>
  );
}
