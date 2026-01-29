import { ReactNode } from "react";
import { DocsSidebar } from "../components/DocsSidebar";
import { getDocsStructure } from "../lib/docs";
import { ScrollToTop } from "../components/ScrollToTop";

export async function DocsLayout({ children }: { children: ReactNode }) {
  const docsStructure = await getDocsStructure();

  return (
    <div className="flex min-h-screen md:px-10">
      <ScrollToTop />
      <DocsSidebar docsStructure={docsStructure} />
      {children}
    </div>
  );
}
