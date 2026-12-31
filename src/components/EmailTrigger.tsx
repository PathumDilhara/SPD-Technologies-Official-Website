"use client";

import type { ReactNode } from "react";
import { useEmailModal } from "@/components/EmailModalProvider";

interface EmailTriggerProps {
  children: ReactNode;
  className?: string;
  subject?: string;
  message?: string;
  ariaLabel?: string;
}

export function EmailTrigger({
  children,
  className,
  subject,
  message,
  ariaLabel,
}: EmailTriggerProps) {
  const { openEmailModal } = useEmailModal();

  return (
    <button
      type="button"
      onClick={() => openEmailModal({ subject, message })}
      className={className}
      aria-label={ariaLabel}
    >
      {children}
    </button>
  );
}
