import type { Metadata } from "next";
import { Suspense, type ReactNode } from "react";
import "./globals.css";
import Header from "./header";

export const metadata: Metadata = {
  title: "Custom Connections",
  description: "Create your own custom game of connections.",
};

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="mx-auto flex max-w-screen-md flex-col gap-4 bg-stone-50 p-4 text-stone-900 sm:p-8">
        <Suspense>
          <Header />
        </Suspense>

        <Suspense>{children}</Suspense>
      </body>
    </html>
  );
}
