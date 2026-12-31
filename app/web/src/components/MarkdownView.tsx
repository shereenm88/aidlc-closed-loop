import type { ReactNode } from "react";

function renderInline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={idx}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith("*") && part.endsWith("*")) {
      return <em key={idx}>{part.slice(1, -1)}</em>;
    }
    return part;
  });
}

export function MarkdownView({ content }: { content: string }) {
  const lines = content.split("\n");
  const blocks: ReactNode[] = [];
  let listItems: string[] = [];

  const flushList = (key: string) => {
    if (listItems.length === 0) return;
    blocks.push(
      <ul key={key} style={{ margin: "0.4rem 0 0.75rem", paddingLeft: "1.25rem" }}>
        {listItems.map((item, i) => (
          <li key={i} style={{ marginBottom: "0.25rem" }}>
            {renderInline(item)}
          </li>
        ))}
      </ul>,
    );
    listItems = [];
  };

  lines.forEach((rawLine, idx) => {
    const line = rawLine.trim();
    if (!line) {
      flushList(`ul-${idx}`);
      return;
    }
    if (line.startsWith("- ") || line.startsWith("* ")) {
      listItems.push(line.slice(2));
      return;
    }
    flushList(`ul-${idx}`);
    if (line.startsWith("### ")) {
      blocks.push(<h4 key={idx} style={{ margin: "0.6rem 0 0.3rem" }}>{renderInline(line.slice(4))}</h4>);
    } else if (line.startsWith("## ")) {
      blocks.push(<h3 key={idx} style={{ margin: "0.75rem 0 0.35rem" }}>{renderInline(line.slice(3))}</h3>);
    } else {
      blocks.push(<p key={idx} style={{ margin: "0 0 0.6rem" }}>{renderInline(line)}</p>);
    }
  });

  flushList("ul-end");
  return <div>{blocks}</div>;
}
