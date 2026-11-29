import { createElement, Fragment, type ReactNode } from "react";
import type { Locale } from "./config";

export type Messages = Record<string, string>;
export type Values = Record<string, string | number>;
export type RichValues = Record<
  string,
  string | number | ((chunks: ReactNode) => ReactNode)
>;

export type TFunction = {
  /** gettext-style: the English source string is the message id. */
  (msgid: string, values?: Values): string;
  /**
   * Rich text. Tags in the message (`<b>…</b>`, `<link>…</link>`) are replaced by
   * calling the matching function in `values`; `{name}` placeholders take plain
   * values. Tag names are `[a-z][a-z0-9]*`. Self-closing `<br/>` supported.
   */
  rich: (msgid: string, values?: RichValues) => ReactNode;
  locale: Locale;
};

/**
 * Marks a string for extraction/translation without translating it (gettext's
 * `N_`). Use for data tables (nav links, post lists…) that are translated later
 * with `t(entry.label)` at render time.
 */
export const msg = <T extends string>(msgid: T): T => msgid;

function interpolate(text: string, values?: Values): string {
  if (!values) return text;
  return text.replace(/\{(\w+)\}/g, (whole, key: string) =>
    key in values ? String(values[key]) : whole,
  );
}

const TOKEN = /<(\/?)([a-z][a-z0-9]*)\s*(\/?)>|\{(\w+)\}/g;

function renderRich(text: string, values: RichValues = {}): ReactNode {
  type Frame = { tag: string | null; nodes: ReactNode[] };
  const stack: Frame[] = [{ tag: null, nodes: [] }];
  let last = 0;
  let key = 0;
  const push = (node: ReactNode) => stack[stack.length - 1].nodes.push(node);
  const wrap = (tag: string, children: ReactNode[]): ReactNode => {
    const fn = values[tag];
    const inner = createElement(Fragment, { key: key++ }, ...children);
    return typeof fn === "function" ? fn(inner) : inner;
  };

  for (const m of text.matchAll(TOKEN)) {
    if (m.index! > last) push(text.slice(last, m.index));
    last = m.index! + m[0].length;
    const [, closing, tag, selfClosing, placeholder] = m;
    if (placeholder !== undefined) {
      const v = values[placeholder];
      push(typeof v === "function" ? v(null) : v === undefined ? m[0] : String(v));
    } else if (selfClosing) {
      push(wrap(tag, []));
    } else if (!closing) {
      stack.push({ tag, nodes: [] });
    } else if (stack.length > 1 && stack[stack.length - 1].tag === tag) {
      const frame = stack.pop()!;
      push(wrap(tag, frame.nodes));
    } else {
      push(m[0]);
    }
  }
  if (last < text.length) push(text.slice(last));
  // Unclosed tags: flatten so text is never lost.
  while (stack.length > 1) {
    const frame = stack.pop()!;
    push(createElement(Fragment, { key: key++ }, ...frame.nodes));
  }
  return createElement(Fragment, null, ...stack[0].nodes);
}

export function createT(locale: Locale, messages: Messages = {}): TFunction {
  const lookup = (msgid: string) =>
    locale !== "en" && Object.hasOwn(messages, msgid) && messages[msgid] !== ""
      ? messages[msgid]
      : msgid;
  const t = ((msgid: string, values?: Values) =>
    interpolate(lookup(msgid), values)) as TFunction;
  t.rich = (msgid, values) => renderRich(lookup(msgid), values);
  t.locale = locale;
  return t;
}
