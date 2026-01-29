"use client";

import Link from "next/link";
import { ArrowRight, Book, Key, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 text-gray-900 dark:text-gray-100">
      <div className="relative isolate px-6 pt-14 lg:px-8">
        <div className="mx-auto max-w-2xl py-32 sm:py-48 lg:py-56">
          <div className="text-center">
            <h1 className="text-4xl font-bold tracking-tight sm:text-6xl mb-6">
              Document your project with style
            </h1>
            <p className="text-lg leading-8 text-gray-600 dark:text-gray-400 mb-10">
              A minimalist, high-performance documentation starter kit. 
              Built with Next.js, Tailwind CSS, and MDX.
            </p>
            <div className="flex items-center justify-center gap-x-6">
              <Link
                href="/docs/getting-started"
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 flex items-center gap-2"
              >
                Get Started <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="https://github.com/grampro/grampro-docs-template"
                className="text-sm font-semibold leading-6"
              >
                Learn more <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
        
        {/* Feature Grid */}
        <div className="mx-auto max-w-7xl px-6 lg:px-8 pb-24">
          <div className="mx-auto max-w-2xl lg:max-w-none">
            <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <Book className="h-5 w-5 flex-none text-indigo-600" />
                  MDX Powered
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                  <p className="flex-auto">Write your content in Markdown with the full power of React components.</p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <Zap className="h-5 w-5 flex-none text-indigo-600" />
                  Fast & SEO Ready
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                  <p className="flex-auto">Automatic sitemaps, metadata generation, and zero-CLS loading states.</p>
                </dd>
              </div>
              <div className="flex flex-col">
                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7">
                  <Key className="h-5 w-5 flex-none text-indigo-600" />
                  Type Safe
                </dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600 dark:text-gray-400">
                  <p className="flex-auto">Built with TypeScript to ensure your documentation implementation is robust.</p>
                </dd>
              </div>
            </dl>
          </div>
        </div>

      </div>
    </div>
  );
}
