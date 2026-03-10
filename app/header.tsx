"use client";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";
import Link from "next/link";

/* eslint-disable @next/next/no-img-element */

export default function Header() {
  const params = useSearchParams();
  const isEmbed = params.get("embed") === "true";

  useEffect(() => {
    if (isEmbed) {
      document.body.classList.add("embed");
    }
  }, [isEmbed]);

  if (isEmbed) return null;

  return (
    <>
      <header className="flex items-center gap-4">
        <Link href="/" className="shrink-0">
          <img
            src="/logo-1024.png"
            alt="Custom Connections Logo"
            className="h-12 w-12"
          />
        </Link>

        <div>
          <Link href="/">
            <h1 className="text-2xl font-bold">Custom Connections</h1>
          </Link>
          <p>Group words that share a common thread.</p>
        </div>
      </header>
      <hr className="border-stone-300" />
    </>
  );
}
