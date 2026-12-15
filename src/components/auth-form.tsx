"use client";

import type { ComponentProps } from "react";

/**
 * Thin wrapper around <form> for the auth screens.
 */
export function AuthForm(props: ComponentProps<"form">) {
  return <form {...props} />;
}
