"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
  type ReactNode,
} from "react";
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  FileText,
  ImagePlus,
  Loader2,
  Paperclip,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { SITE } from "@/lib/site";

interface EmailModalOptions {
  subject?: string;
  message?: string;
}

interface EmailModalContextValue {
  openEmailModal: (options?: EmailModalOptions) => void;
  closeEmailModal: () => void;
}

interface AttachmentItem {
  id: string;
  file: File;
  previewUrl?: string;
}

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_TOTAL_SIZE_BYTES = 10 * 1024 * 1024;

const EmailModalContext = createContext<EmailModalContextValue | null>(null);

export function useEmailModal() {
  const ctx = useContext(EmailModalContext);
  if (!ctx) {
    throw new Error("useEmailModal must be used inside EmailModalProvider");
  }
  return ctx;
}

function formatBytes(bytes: number) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

export function EmailModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [senderEmail, setSenderEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [attachments, setAttachments] = useState<AttachmentItem[]>([]);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const imageInputRef = useRef<HTMLInputElement | null>(null);
  const emailInputRef = useRef<HTMLInputElement | null>(null);

  const revokePreviews = useCallback((items: AttachmentItem[]) => {
    items.forEach((item) => {
      if (item.previewUrl) URL.revokeObjectURL(item.previewUrl);
    });
  }, []);

  const resetForm = useCallback(() => {
    setSenderEmail("");
    setSubject("");
    setMessage("");
    setAttachments((prev) => {
      revokePreviews(prev);
      return [];
    });
    setStatus("idle");
    setErrorMsg("");
  }, [revokePreviews]);

  const openEmailModal = useCallback((options?: EmailModalOptions) => {
    setStatus("idle");
    setErrorMsg("");
    if (options?.subject !== undefined) setSubject(options.subject);
    if (options?.message !== undefined) setMessage(options.message);
    setIsOpen(true);
  }, []);

  const closeEmailModal = useCallback(() => {
    if (status === "sending") return;
    setIsOpen(false);
  }, [status]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const timer = window.setTimeout(() => {
      emailInputRef.current?.focus();
    }, 40);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeEmailModal();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, closeEmailModal]);

  const handleFilesSelected = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = Array.from(event.target.files ?? []);
    if (selected.length === 0) return;

    setErrorMsg("");
    const currentTotal = attachments.reduce((sum, item) => sum + item.file.size, 0);
    let runningTotal = currentTotal;
    const additions: AttachmentItem[] = [];

    for (const file of selected) {
      if (file.size > MAX_FILE_SIZE_BYTES) {
        setErrorMsg(`"${file.name}" exceeds the 5 MB per-file limit.`);
        continue;
      }
      if (runningTotal + file.size > MAX_TOTAL_SIZE_BYTES) {
        setErrorMsg("Total attachments cannot exceed 10 MB.");
        break;
      }
      runningTotal += file.size;
      const isImage = file.type.startsWith("image/");
      additions.push({
        id: `${file.name}-${file.size}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        file,
        previewUrl: isImage ? URL.createObjectURL(file) : undefined,
      });
    }

    if (additions.length > 0) {
      setAttachments((prev) => [...prev, ...additions]);
    }
    event.target.value = "";
  };

  const removeAttachment = (id: string) => {
    setAttachments((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMsg("");

    const trimmedEmail = senderEmail.trim();
    const trimmedSubject = subject.trim();
    const trimmedMessage = message.trim();

    if (!trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMsg("Please fill in your email, title and description.");
      return;
    }

    setStatus("sending");

    try {
      const formData = new FormData();
      formData.append("email", trimmedEmail);
      formData.append("_replyto", trimmedEmail);
      formData.append("_subject", trimmedSubject);
      formData.append("_template", "table");
      formData.append(
        "_autoresponse",
        `Thank you for contacting ${SITE.name}. We have received your message ("${trimmedSubject}") and will reply to you shortly.\n\n— ${SITE.name}\n${SITE.tagline}`
      );
      formData.append("message", trimmedMessage);

      attachments.forEach((item, index) => {
        const fieldName = index === 0 ? "attachment" : `attachment_${index + 1}`;
        formData.append(fieldName, item.file, item.file.name);
      });

      const response = await fetch(SITE.formSubmitAjaxUrl, {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      const data = (await response.json().catch(() => null)) as
        | { success?: string | boolean; message?: string }
        | null;

      if (response.ok && (data?.success === true || data?.success === "true")) {
        setStatus("sent");
      } else {
        setStatus("error");
        setErrorMsg(
          data?.message ||
            "Could not send your message right now. You can retry or open Gmail directly below."
        );
      }
    } catch {
      setStatus("error");
      setErrorMsg(
        "Network error while sending. Please check your connection or use Open in Gmail."
      );
    }
  };

  const gmailComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
    SITE.email
  )}&su=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
    message.trim() + (senderEmail.trim() ? `\n\nFrom: ${senderEmail.trim()}` : "")
  )}`;

  return (
    <EmailModalContext.Provider value={{ openEmailModal, closeEmailModal }}>
      {children}

      {isOpen && (
        <div
          className="fixed inset-0 z-[100] flex items-end justify-center bg-[#061638]/55 p-0 backdrop-blur-xs sm:items-center sm:p-4"
          onClick={closeEmailModal}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="email-composer-title"
            className="flex max-h-[94vh] w-full flex-col overflow-hidden rounded-t-3xl border border-[#E3ECF8] bg-white shadow-[0_32px_80px_-20px_rgba(6,22,56,0.45)] sm:max-w-2xl sm:rounded-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Gmail-style dark header bar */}
            <div className="flex items-center justify-between bg-[#061638] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2.5">
                <span className="h-2.5 w-2.5 rounded-full bg-[#00A8FF]" aria-hidden="true" />
                <h2 id="email-composer-title" className="text-sm font-semibold tracking-wide">
                  New Message
                </h2>
              </div>
              <button
                type="button"
                onClick={closeEmailModal}
                disabled={status === "sending"}
                aria-label="Close email composer"
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-white/75 transition-colors hover:bg-white/10 hover:text-white disabled:opacity-50"
              >
                <X className="h-4.5 w-4.5" />
              </button>
            </div>

            {status === "sent" ? (
              <div className="flex flex-col items-center justify-center px-6 py-14 text-center sm:px-10">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F4F8FF] text-[#0756C9] ring-1 ring-[#E3ECF8]">
                  <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#061638]">
                  Message sent successfully
                </h3>
                <p className="mt-2 max-w-md text-sm leading-relaxed text-[#061638]/70">
                  Your message has been delivered to{" "}
                  <span className="font-semibold text-[#061638]">{SITE.email}</span>. We will reply to{" "}
                  <span className="font-semibold text-[#061638]">{senderEmail}</span>.
                </p>
                <div className="mt-7 flex flex-col gap-2.5 sm:flex-row">
                  <button
                    type="button"
                    onClick={resetForm}
                    className="inline-flex items-center justify-center rounded-xl border border-[#E3ECF8] bg-[#F4F8FF] px-5 py-2.5 text-sm font-semibold text-[#061638] transition-colors hover:border-[#0756C9]/35"
                  >
                    Send Another
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      resetForm();
                      setIsOpen(false);
                    }}
                    className="inline-flex items-center justify-center rounded-xl bg-[#0756C9] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#0545a3]"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
                <div className="flex-1 overflow-y-auto">
                  {/* To row */}
                  <div className="flex items-center gap-3 border-b border-[#E3ECF8] px-5 py-3 text-sm">
                    <span className="w-16 shrink-0 font-medium text-[#061638]/55">To</span>
                    <span className="inline-flex items-center rounded-full border border-[#E3ECF8] bg-[#F4F8FF] px-3 py-1 font-mono text-xs font-medium text-[#0756C9]">
                      {SITE.email}
                    </span>
                  </div>

                  {/* From row */}
                  <div className="flex items-center gap-3 border-b border-[#E3ECF8] px-5 py-2.5 text-sm">
                    <label
                      htmlFor="composer-from"
                      className="w-16 shrink-0 font-medium text-[#061638]/55"
                    >
                      From
                    </label>
                    <input
                      ref={emailInputRef}
                      id="composer-from"
                      name="email"
                      type="email"
                      required
                      value={senderEmail}
                      onChange={(e) => setSenderEmail(e.target.value)}
                      placeholder="Your email address"
                      className="w-full bg-transparent py-1 text-sm text-[#061638] placeholder:text-[#061638]/40 focus:outline-none"
                    />
                  </div>

                  {/* Subject row */}
                  <div className="flex items-center gap-3 border-b border-[#E3ECF8] px-5 py-2.5 text-sm">
                    <label
                      htmlFor="composer-subject"
                      className="w-16 shrink-0 font-medium text-[#061638]/55"
                    >
                      Subject
                    </label>
                    <input
                      id="composer-subject"
                      name="subject"
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="Project title or subject"
                      className="w-full bg-transparent py-1 text-sm font-medium text-[#061638] placeholder:font-normal placeholder:text-[#061638]/40 focus:outline-none"
                    />
                  </div>

                  {/* Message body */}
                  <div className="px-5 py-3.5">
                    <label htmlFor="composer-message" className="sr-only">
                      Message description
                    </label>
                    <textarea
                      id="composer-message"
                      name="message"
                      required
                      rows={7}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Write your message, project goals, timeline or details here..."
                      className="w-full resize-none bg-transparent text-sm leading-relaxed text-[#061638] placeholder:text-[#061638]/40 focus:outline-none"
                    />
                  </div>

                  {/* Attached files and media previews */}
                  {attachments.length > 0 && (
                    <div className="border-t border-[#E3ECF8] bg-[#F4F8FF]/55 px-5 py-3">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-[#061638]/55">
                        Attachments ({attachments.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {attachments.map((item) => (
                          <div
                            key={item.id}
                            className="flex max-w-[230px] items-center gap-2 rounded-xl border border-[#E3ECF8] bg-white p-1.5 pr-2 shadow-xs"
                          >
                            {item.previewUrl ? (
                              // Blob URL preview for locally attached image
                              // eslint-disable-next-line @next/next/no-img-element
                              <img
                                src={item.previewUrl}
                                alt={item.file.name}
                                className="h-9 w-9 shrink-0 rounded-lg object-cover"
                              />
                            ) : (
                              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F4F8FF] text-[#0756C9]">
                                <FileText className="h-4.5 w-4.5" aria-hidden="true" />
                              </span>
                            )}
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-xs font-medium text-[#061638]">
                                {item.file.name}
                              </p>
                              <p className="text-[10px] text-[#061638]/50">
                                {formatBytes(item.file.size)}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeAttachment(item.id)}
                              aria-label={`Remove ${item.file.name}`}
                              className="rounded-md p-1 text-[#061638]/45 hover:bg-[#F4F8FF] hover:text-red-600"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {errorMsg && (
                    <div className="mx-5 mb-3 flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700">
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>

                {/* Hidden file inputs */}
                <input
                  ref={fileInputRef}
                  type="file"
                  multiple
                  onChange={handleFilesSelected}
                  className="hidden"
                />
                <input
                  ref={imageInputRef}
                  type="file"
                  accept="image/*,video/*"
                  multiple
                  onChange={handleFilesSelected}
                  className="hidden"
                />

                {/* Gmail-style bottom toolbar */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E3ECF8] bg-[#F4F8FF]/60 px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="submit"
                      disabled={status === "sending"}
                      className="inline-flex items-center gap-2 rounded-full bg-[#0756C9] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#0545a3] disabled:cursor-not-allowed disabled:opacity-70"
                    >
                      {status === "sending" ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        <>
                          Send
                          <Send className="h-3.5 w-3.5" aria-hidden="true" />
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      title="Attach files"
                      aria-label="Attach files"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#061638]/70 transition-colors hover:bg-white hover:text-[#0756C9]"
                    >
                      <Paperclip className="h-4.5 w-4.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => imageInputRef.current?.click()}
                      title="Insert photos or videos"
                      aria-label="Insert photos or videos"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#061638]/70 transition-colors hover:bg-white hover:text-[#0756C9]"
                    >
                      <ImagePlus className="h-4.5 w-4.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <a
                      href={gmailComposeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 text-xs font-medium text-[#061638]/65 transition-colors hover:bg-white hover:text-[#0756C9]"
                    >
                      Open in Gmail
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      disabled={status === "sending"}
                      title="Discard draft"
                      aria-label="Discard draft"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#061638]/55 transition-colors hover:bg-white hover:text-red-600 disabled:opacity-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </EmailModalContext.Provider>
  );
}
