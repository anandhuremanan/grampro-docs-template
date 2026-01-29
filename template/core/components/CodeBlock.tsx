"use client";

import { Copy, Check } from "lucide-react";
import { useState, useRef } from "react";

export const CodeBlock = ({ children, ...props }: any) => {
  const [copied, setCopied] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);

  // Copy to clipboard function
  const copyToClipboard = async () => {
    if (!preRef.current) return;
    
    // Get text content
    const codeContent = preRef.current.textContent || "";
    
    try {
      await navigator.clipboard.writeText(codeContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy code:", err);
    }
  };

  return (
    <div className="relative my-6 group">
      <div className="absolute right-2 top-2 z-10">
        <button
          onClick={copyToClipboard}
          className="flex items-center gap-1 px-2 py-1 rounded bg-gray-800/50 hover:bg-gray-700/50 text-gray-300 transition-all opacity-0 group-hover:opacity-100"
          title="Copy code"
        >
          {copied ? <Check size={14} /> : <Copy size={14} />}
        </button>
      </div>

      <pre
        ref={preRef}
        {...props}
        className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 text-sm"
      >
        {children}
      </pre>
    </div>
  );
};

