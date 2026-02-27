import React from 'react';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';

interface MarkdownRendererProps {
  content: string;
}

export const MarkdownRenderer: React.FC<MarkdownRendererProps> = ({ content }) => {
  return (
    <div className="prose prose-invert max-w-none prose-pre:p-0 prose-pre:bg-transparent">
      <Markdown
        remarkPlugins={[remarkGfm]}
        components={{
          code({ node, inline, className, children, ...props }: any) {
            const match = /language-(\w+)/.exec(className || '');
            return !inline && match ? (
              <div className="relative group my-6">
                <div className="absolute -top-3 right-4 bg-zinc-800 text-zinc-400 text-xs px-2 py-1 rounded border border-zinc-700 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
                  {match[1].toUpperCase()}
                </div>
                <SyntaxHighlighter
                  style={vscDarkPlus}
                  language={match[1]}
                  PreTag="div"
                  className="rounded-xl !bg-zinc-950 !m-0 border border-zinc-800"
                  {...props}
                >
                  {String(children).replace(/\n$/, '')}
                </SyntaxHighlighter>
              </div>
            ) : (
              <code className="bg-zinc-800 text-zinc-200 px-1.5 py-0.5 rounded text-sm font-mono" {...props}>
                {children}
              </code>
            );
          },
          h1: ({ children }) => <h1 className="text-4xl font-bold mb-8 text-white tracking-tight border-b border-zinc-800 pb-4">{children}</h1>,
          h2: ({ children }) => <h2 className="text-2xl font-semibold mt-12 mb-6 text-zinc-100 flex items-center gap-2">{children}</h2>,
          h3: ({ children }) => <h3 className="text-xl font-medium mt-8 mb-4 text-zinc-200">{children}</h3>,
          p: ({ children }) => <p className="text-zinc-400 leading-relaxed mb-6">{children}</p>,
          ul: ({ children }) => <ul className="list-disc list-inside space-y-2 mb-6 text-zinc-400">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal list-inside space-y-2 mb-6 text-zinc-400">{children}</ol>,
          table: ({ children }) => (
            <div className="overflow-x-auto my-8 rounded-xl border border-zinc-800">
              <table className="w-full text-left border-collapse bg-zinc-900/50">{children}</table>
            </div>
          ),
          thead: ({ children }) => <thead className="bg-zinc-800/50 text-zinc-200">{children}</thead>,
          th: ({ children }) => <th className="p-4 font-semibold border-b border-zinc-800">{children}</th>,
          td: ({ children }) => <td className="p-4 border-b border-zinc-800 text-zinc-400">{children}</td>,
          blockquote: ({ children }) => (
            <blockquote className="border-l-4 border-emerald-500 bg-emerald-500/5 p-6 my-8 rounded-r-xl italic text-zinc-300">
              {children}
            </blockquote>
          ),
        }}
      >
        {content}
      </Markdown>
    </div>
  );
};
