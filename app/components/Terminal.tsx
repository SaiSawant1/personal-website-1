"use client";

import { useEffect, useRef } from "react";
import { terminalLines, type TerminalOutputItem } from "../data/portfolio";

export default function Terminal() {
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;

    body.innerHTML = "";
    const timeouts: number[] = [];
    const intervals: number[] = [];

    const typeText = (
      el: HTMLElement,
      text: string,
      startDelay: number
    ): number => {
      let i = 0;
      const total = text.length * 60;
      const id = window.setTimeout(function step() {
        if (i < text.length) {
          el.textContent += text[i++];
          const next = window.setTimeout(step, 60 + Math.random() * 40);
          timeouts.push(next);
        }
      }, startDelay);
      timeouts.push(id);
      return total;
    };

    const renderOutputItem = (item: TerminalOutputItem): string => {
      if ("plain" in item) {
        return `<span class="t-output">${item.plain}</span>`;
      }
      return `<span class="t-key">${item.label}</span><span class="t-output">: </span><span class="t-val">${item.val}</span>`;
    };

    let delay = 800;

    terminalLines.forEach((line) => {
      if (line.type === "prompt") {
        const lineEl = document.createElement("div");
        lineEl.className = "t-line";
        const promptSpan = document.createElement("span");
        promptSpan.className = "t-prompt";
        promptSpan.textContent = "~/portfolio $ ";
        const cmdSpan = document.createElement("span");
        cmdSpan.className = "t-cmd";
        lineEl.appendChild(promptSpan);
        lineEl.appendChild(cmdSpan);
        if (line.cursor) {
          const blink = document.createElement("span");
          blink.className = "cursor-blink";
          lineEl.appendChild(blink);
        }
        body.appendChild(lineEl);

        if (!line.cursor) {
          const typeDuration = typeText(cmdSpan, line.text, delay);
          delay += typeDuration + 300;
        }
      } else {
        line.items.forEach((item) => {
          const out = document.createElement("div");
          out.className = "t-out-line";
          out.innerHTML = renderOutputItem(item);
          body.appendChild(out);
          const id = window.setTimeout(() => {
            out.classList.add("visible");
          }, delay);
          timeouts.push(id);
          delay += 120;
        });
      }
    });

    return () => {
      timeouts.forEach((t) => clearTimeout(t));
      intervals.forEach((i) => clearInterval(i));
    };
  }, []);

  return (
    <div className="terminal-box">
      <div className="terminal-header">
        <div className="terminal-dot" />
        <div className="terminal-dot" />
        <div className="terminal-dot" />
        <span className="terminal-title">~/portfolio — bash</span>
      </div>
      <div className="terminal-body" ref={bodyRef} />
    </div>
  );
}
