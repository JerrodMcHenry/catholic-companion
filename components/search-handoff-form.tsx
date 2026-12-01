"use client";

// A search box on another page (Home, Faith & Life). On submit it hands the words to the search page in memory
// (lib/search-handoff.ts) and opens /search with no query in the address (D3, F5B).
// The input has no name, so if the page is used before its script loads, the plain form opens /search without the
// words rather than putting them in the address and the host's logs.

import { useEffect, type ComponentProps } from "react";
import { useRouter } from "next/navigation";
import { handOff } from "@/lib/search-handoff";

type Props = Omit<ComponentProps<"form">, "action" | "onSubmit" | "method"> & { prefetch?: boolean };

export function SearchHandoffForm({ prefetch = true, children, ...props }: Props) {
  const router = useRouter();
  useEffect(() => {
    if (prefetch) router.prefetch("/search");
  }, [prefetch, router]);
  return (
    <form
      {...props}
      action="/search"
      onSubmit={(e) => {
        e.preventDefault();
        handOff(e.currentTarget.querySelector<HTMLInputElement>("input[type=search]")?.value ?? "");
        router.push("/search");
      }}
    >
      {children}
    </form>
  );
}
