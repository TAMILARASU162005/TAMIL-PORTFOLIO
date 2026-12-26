import { useState } from 'react';
import { Copy, Check, AlertTriangle } from 'lucide-react';
import ChatbotAvatar from './ChatbotAvatar';

function renderInlineFormatting(text, keyPrefix) {
  const tokenRegex =
    /(\[[^\]]+\]\((?:https?:\/\/|mailto:)[^)\s]+\)|\*\*[^*]+\*\*|`[^`]+`|https?:\/\/[^\s)]+|mailto:[^\s)]+)/g;
  const parts = [];
  let lastIndex = 0;
  let match;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }

    const token = match[0];
    const tokenKey = `${keyPrefix}-${match.index}`;

    if (token.startsWith('[')) {
      const linkMatch = token.match(/^\[([^\]]+)\]\(((?:https?:\/\/|mailto:)[^)\s]+)\)$/);
      if (linkMatch) {
        const [, label, href] = linkMatch;
        parts.push(
          <a
            key={tokenKey}
            href={href}
            target={href.startsWith('mailto:') ? undefined : '_blank'}
            rel={href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
            className="underline decoration-[#8B5CF6]/70 underline-offset-2 text-[#A78BFA] hover:text-white"
          >
            {label}
          </a>
        );
      } else {
        parts.push(token);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={tokenKey} className="font-semibold text-white">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={tokenKey}
          className="rounded border border-white/10 bg-[#050505] px-1.5 py-0.5 font-mono text-[11px] text-[#FF4569]"
        >
          {token.slice(1, -1)}
        </code>
      );
    } else if (token.startsWith('http://') || token.startsWith('https://') || token.startsWith('mailto:')) {
      parts.push(
        <a
          key={tokenKey}
          href={token}
          target={token.startsWith('mailto:') ? undefined : '_blank'}
          rel={token.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
          className="underline decoration-[#8B5CF6]/70 underline-offset-2 text-[#A78BFA] hover:text-white break-all"
        >
          {token}
        </a>
      );
    } else {
      parts.push(token);
    }

    lastIndex = tokenRegex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }

  return parts;
}

function CodeBlock({ language, code }) {
  const [copied, setCopied] = useState(false);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  return (
    <div className="my-2.5 overflow-hidden rounded-xl border border-white/10 bg-[#050508]">
      <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0e0e16] px-3 py-1.5 font-mono text-[10px] text-[#A1A1AA]">
        <span className="uppercase">{language || 'code'}</span>
        <button
          type="button"
          onClick={copyCode}
          className="inline-flex items-center gap-1 text-[#A1A1AA] hover:text-white"
        >
          {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
          <span>{copied ? 'Copied' : 'Copy'}</span>
        </button>
      </div>
      <pre className="overflow-x-auto p-3 font-mono text-xs leading-relaxed text-white/90">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function MarkdownContent({ content }) {
  const blocks = [];
  const fenceRegex = /```([a-zA-Z0-9_-]*)\n([\s\S]*?)```/g;
  let lastIndex = 0;
  let match;

  while ((match = fenceRegex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      blocks.push({ type: 'text', value: content.slice(lastIndex, match.index) });
    }
    blocks.push({ type: 'code', language: match[1], value: match[2].replace(/\n$/, '') });
    lastIndex = fenceRegex.lastIndex;
  }

  if (lastIndex < content.length) {
    blocks.push({ type: 'text', value: content.slice(lastIndex) });
  }

  return (
    <div className="space-y-2 text-[13px] leading-relaxed text-white/90">
      {blocks.map((block, bIdx) => {
        if (block.type === 'code') {
          return <CodeBlock key={`code-${bIdx}`} language={block.language} code={block.value} />;
        }

        const lines = block.value.split('\n');
        return (
          <div key={`txt-${bIdx}`} className="space-y-1.5">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={`sp-${lIdx}`} className="h-1" />;

              if (/^---+$/.test(trimmed)) {
                return <hr key={`hr-${lIdx}`} className="my-2 border-white/10" />;
              }

              if (/^[-*•]\s+/.test(trimmed)) {
                return (
                  <div key={`li-${lIdx}`} className="flex items-start gap-2 pl-1">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#FF1744]" />
                    <span>{renderInlineFormatting(trimmed.replace(/^[-*•]\s+/, ''), `${bIdx}-${lIdx}`)}</span>
                  </div>
                );
              }

              if (/^\d+\.\s+/.test(trimmed)) {
                const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
                return (
                  <div key={`oli-${lIdx}`} className="flex items-start gap-2 pl-1">
                    <span className="font-mono text-xs font-semibold text-[#8B5CF6]">
                      {numMatch[1]}
                    </span>
                    <span>{renderInlineFormatting(numMatch[2], `${bIdx}-${lIdx}`)}</span>
                  </div>
                );
              }

              if (/^#{1,3}\s+/.test(trimmed)) {
                return (
                  <div
                    key={`h-${lIdx}`}
                    className="pt-1 font-display text-sm font-bold text-white"
                  >
                    {renderInlineFormatting(trimmed.replace(/^#{1,3}\s+/, ''), `${bIdx}-${lIdx}`)}
                  </div>
                );
              }

              return (
                <p key={`p-${lIdx}`}>{renderInlineFormatting(line, `${bIdx}-${lIdx}`)}</p>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

export default function ChatMessageBubble({ message, isStreamingThis = false }) {
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';
  const isError = Boolean(message.isError);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard unavailable
    }
  };

  if (isUser) {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] space-y-1">
          <div className="rounded-2xl rounded-tr-sm border border-[#8B5CF6]/45 bg-gradient-to-br from-[#1b112c]/90 to-[#110c1b]/95 px-4 py-2.5 text-[13px] leading-relaxed text-white shadow-[0_8px_24px_rgba(139,92,246,0.12)] whitespace-pre-wrap">
            {message.content}
          </div>
          <div className="text-right font-mono text-[10px] text-[#A1A1AA]/70">
            {message.timestamp}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-start gap-2.5">
      <ChatbotAvatar size="xs" isSpeaking={isStreamingThis} animateIdle={false} className="mt-1" />

      <div className="min-w-0 max-w-[85%] flex-1 space-y-1.5">
        <div
          className={`rounded-2xl rounded-tl-sm border px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.45)] ${
            isError
              ? 'border-[#FF1744]/55 bg-[#1c0a10]/90'
              : 'border-white/10 bg-[#101018]/90'
          }`}
        >
          {isError ? (
            <div className="flex items-start gap-2.5 text-xs leading-relaxed text-white/90">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF1744]" />
              <span>{message.content}</span>
            </div>
          ) : message.content ? (
            <MarkdownContent content={message.content} />
          ) : (
            <div className="flex items-center gap-1.5 py-1">
              <span className="h-2 w-2 animate-bounce rounded-full bg-[#FF1744] [animation-delay:-0.2s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-[#8B5CF6] [animation-delay:-0.1s]" />
              <span className="h-2 w-2 animate-bounce rounded-full bg-white/70" />
            </div>
          )}
        </div>

        {/* Message Meta + Copy Action matching Reference Screen 2 */}
        <div className="flex items-center gap-3 px-1">
          <span className="font-mono text-[10px] text-[#A1A1AA]/70">{message.timestamp}</span>
          {!isStreamingThis && message.content && !isError && (
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-[#101014] px-2 py-0.5 font-mono text-[10px] text-[#A1A1AA] transition-colors hover:border-[#8B5CF6]/50 hover:text-white"
            >
              {copied ? (
                <>
                  <Check className="h-2.5 w-2.5 text-emerald-400" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-2.5 w-2.5" />
                  <span>Copy</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
