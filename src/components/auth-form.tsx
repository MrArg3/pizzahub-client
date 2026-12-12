"use client";

import type { ComponentProps } from "react";

/**
 * Thin wrapper around <form> for the auth screens.
 * The UI is not wired to a backend yet, so submitting is a no-op
 * instead of triggering a full page navigation.
 */
export function AuthForm(props: ComponentProps<"form">) {
  return <form {...props} onSubmit={(event) => event.preventDefault()} />;
}
