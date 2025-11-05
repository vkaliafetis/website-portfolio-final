"use client";

import "./globals.css";
import { useState } from "react";
import Intro from "@/components/Intro";
import CodeModeToggle from "@/components/CodeModeToggle";
import Header from "@/components/Header";

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  const [entered, setEntered] = useState(false);

  return (
    <html lang="en">
      <body>
        {!entered && <Intro onFinish={() => setEntered(true)} />}
        {entered && (
          <>
            <Header />
            {children}
            <CodeModeToggle />
          </>
        )}
      </body>
    </html>
  );
}
