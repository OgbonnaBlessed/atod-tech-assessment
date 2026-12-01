"use client";

import { useEffect } from "react";
import { CircleAlertIcon } from "lucide-react";

import { AuroraBackground } from "@/components/layout/aurora-background";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { glassStrong, gradientButton } from "@/lib/glass";
import { cn } from "@/lib/utils";
import type { GlobalErrorProps } from "@/types/error";

/** Last-resort boundary so an unexpected render error never shows a blank page. */
export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="relative isolate flex min-h-dvh items-center justify-center p-6">
      <AuroraBackground />
      <div
        className={cn(
          glassStrong,
          "flex w-full max-w-md flex-col gap-5 rounded-2xl p-6",
        )}
      >
        <Alert
          variant="destructive"
          className="border-destructive/30 bg-transparent"
        >
          <CircleAlertIcon aria-hidden="true" />
          <AlertTitle>Something went wrong</AlertTitle>
          <AlertDescription>
            An unexpected error occurred while loading this page.
          </AlertDescription>
        </Alert>
        <Button onClick={reset} className={gradientButton}>
          Try again
        </Button>
      </div>
    </div>
  );
}
