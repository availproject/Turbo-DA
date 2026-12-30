"use client";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/ui/themes";
import { ReactNode } from "react";

interface ClerkWrapperProps {
  children: ReactNode;
}

export function ClerkWrapper({ children }: ClerkWrapperProps) {
  return (
    <ClerkProvider
      appearance={{
        theme: dark,
      }}
      dynamic
    >
      {children}
    </ClerkProvider>
  );
}
