import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function slugify(value: string) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function getText(children: unknown): string {
  if (typeof children === "string") return children;
  if (Array.isArray(children)) return children.map(getText).join("");
  if (children && typeof children === "object" && "props" in children) {
    return getText((children as { props: { children?: unknown } }).props.children);
  }
  return "";
}

export function MarkdownRenderer({ content }: { content: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        h2: ({ children }) => {
          const text = getText(children);
          return <h2 id={slugify(text)}>{children}</h2>;
        },
        h3: ({ children }) => {
          const text = getText(children);
          return <h3 id={slugify(text)}>{children}</h3>;
        },
        a: ({ children, href }) => (
          <a href={href} target={href?.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
            {children}
          </a>
        )
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
