import Link from "next/link";
import { publicBreadcrumbJsonLd, serializeJsonLd } from "@/lib/json-ld";

/** Server-rendered navigation and JSON-LD share the same labels and canonical. */
export function PublicBreadcrumb({ name, canonical }: { name: string; canonical: string }) {
  const schema = publicBreadcrumbJsonLd(name, canonical);
  if (!schema) return null;
  const [home, current] = schema.itemListElement;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: serializeJsonLd(schema) }}
      />
      <nav aria-label="Caminho da página" className="mb-4 text-xs text-muted-foreground">
        <ol className="flex min-w-0 flex-wrap items-center gap-2">
          <li><Link href="/" className="hover:text-primary">{home.name}</Link></li>
          <li aria-hidden="true">/</li>
          <li aria-current="page" className="min-w-0 break-words">{current.name}</li>
        </ol>
      </nav>
    </>
  );
}
