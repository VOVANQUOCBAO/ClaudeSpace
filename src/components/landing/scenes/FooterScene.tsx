import { useState, type FormEvent } from "react";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  LoaderCircle,
  Star,
} from "lucide-react";
import logoIconSrc from "../../../assets/logo-icon.png";
import { FOOTER_LINKS } from "../data/landing-content";

const FEEDBACK_ENDPOINT =
  "https://formsubmit.co/ajax/jaysmofficial@gmail.com";

export interface FeedbackInput {
  email: string;
  rating: number;
  message: string;
}

type FeedbackErrors = Partial<Record<keyof FeedbackInput, string>>;
type FeedbackStatus = "idle" | "sending" | "success" | "error";

export function getFeedbackErrorMessage(error: unknown): string {
  const message = error instanceof Error ? error.message : "";

  if (/needs activation|activate form/i.test(message)) {
    return "One-time setup: open jaysmofficial@gmail.com and click Activate Form, then send again.";
  }
  if (/web server/i.test(message)) {
    return "The feedback service rejected this preview URL. Please try from the deployed site.";
  }
  return "Could not send feedback. Check your connection and try again.";
}

export function validateFeedback(input: FeedbackInput): FeedbackErrors {
  const errors: FeedbackErrors = {};

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (!Number.isInteger(input.rating) || input.rating < 1 || input.rating > 5) {
    errors.rating = "Choose a rating from 1 to 5.";
  }
  if (input.message.trim().length < 10) {
    errors.message = "Tell us a little more (at least 10 characters).";
  }

  return errors;
}

export async function submitFeedback(
  input: FeedbackInput,
  fetcher: typeof fetch = fetch
): Promise<void> {
  const response = await fetcher(FEEDBACK_ENDPOINT, {
    method: "POST",
    headers: {
      Accept: "application/json",
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      email: input.email.trim(),
      rating: `${input.rating} / 5`,
      message: input.message.trim(),
      _replyto: input.email.trim(),
      _subject: "New ClaudeSpace landing feedback",
      _template: "table",
    }),
  });

  if (!response.ok) {
    throw new Error(`Feedback request failed with status ${response.status}`);
  }

  const result = (await response.json()) as {
    success?: boolean | string;
    message?: string;
  };
  if (result.success === false || result.success === "false") {
    throw new Error(result.message || "Feedback service rejected the request");
  }
}

export function FooterScene() {
  const [errors, setErrors] = useState<FeedbackErrors>({});
  const [status, setStatus] = useState<FeedbackStatus>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;

    const form = event.currentTarget;
    const formData = new FormData(form);

    // Quietly accept honeypot submissions so bots do not retry.
    if (String(formData.get("website") ?? "").trim()) {
      form.reset();
      setStatus("success");
      return;
    }

    const input: FeedbackInput = {
      email: String(formData.get("email") ?? ""),
      rating: Number(formData.get("rating") ?? 0),
      message: String(formData.get("message") ?? ""),
    };
    const nextErrors = validateFeedback(input);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus("idle");
      return;
    }

    setStatus("sending");
    setErrorMessage("");
    try {
      await submitFeedback(input);
      form.reset();
      setErrors({});
      setStatus("success");
    } catch (error) {
      setErrorMessage(getFeedbackErrorMessage(error));
      setStatus("error");
    }
  }

  return (
    <footer
      className="landing-scene landing-scene-footer landing-scene-footer-full"
      data-scene="footer"
      aria-labelledby="footer-brand-title"
    >
      <div className="footer-scene-inner">
        <div className="footer-top-grid">
          <div className="footer-brand-panel">
            <a href="#top" className="footer-brand" aria-label="ClaudeSpace home">
              <img src={logoIconSrc} alt="" width={38} height={38} />
              <span id="footer-brand-title">
                <strong>Claude</strong>Space
              </span>
            </a>
            <p className="footer-brand-copy">
              A local-first mission control workspace for planning, running,
              reviewing, and remembering real Claude Code work.
            </p>
            <div className="footer-brand-meta" aria-label="ClaudeSpace system summary">
              <span><i aria-hidden="true" /> Local-first</span>
              <span>16 agents</span>
              <span>06 modules</span>
            </div>
          </div>

          <nav className="footer-links-grid" aria-label="Footer">
            {Object.entries(FOOTER_LINKS).map(([title, links]) => (
              <div key={title}>
                <h4>{title}</h4>
                <ul>
                  {links.map((link) => (
                    <li key={link.label}>
                      {"href" in link ? <a href={link.href}>{link.label}</a> : <span>{link.label}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <form
          id="feedback"
          className="footer-feedback footer-feedback-full"
          onSubmit={handleSubmit}
          noValidate
        >
          <div className="footer-feedback-channel" aria-hidden="true">
            <span>Feedback channel / CS-01</span>
            <span><i /> Secure relay</span>
          </div>
          <div className="footer-feedback-layout">
            <div className="footer-feedback-heading">
              <span>Help shape ClaudeSpace</span>
              <h3>Tell us what to improve.</h3>
              <p>
                Share what worked, what got in the way, or what you want the
                workspace to do next.
              </p>
            </div>

            <div className="footer-feedback-fields">
              <div className="footer-feedback-meta">
                <div className="footer-feedback-email-field">
                  <label htmlFor="feedback-email">Your email (so we can reply)</label>
                  <input
                    id="feedback-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={
                      errors.email ? "feedback-email-error" : "feedback-email-help"
                    }
                  />
                  <small id="feedback-email-help">
                    We only use this address to reply to your feedback.
                  </small>
                  {errors.email && (
                    <span id="feedback-email-error" className="footer-field-error">
                      {errors.email}
                    </span>
                  )}
                </div>

                <fieldset className="footer-rating-fieldset">
                  <legend>Your rating</legend>
                  <div className="footer-rating-options">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <div key={rating}>
                        <input
                          id={`feedback-rating-${rating}`}
                          type="radio"
                          name="rating"
                          value={rating}
                        />
                        <label
                          htmlFor={`feedback-rating-${rating}`}
                          aria-label={`${rating} out of 5`}
                        >
                          <Star size={15} aria-hidden="true" />
                          <span>{rating}</span>
                        </label>
                      </div>
                    ))}
                  </div>
                  {errors.rating && (
                    <span className="footer-field-error">{errors.rating}</span>
                  )}
                </fieldset>
              </div>

              <div className="footer-feedback-message-field">
                <label htmlFor="feedback-message">Your feedback</label>
                <textarea
                  id="feedback-message"
                  name="message"
                  rows={5}
                  maxLength={2000}
                  placeholder="What worked, what felt confusing, or what should we build next?"
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "feedback-message-error" : undefined}
                />
                {errors.message && (
                  <span id="feedback-message-error" className="footer-field-error">
                    {errors.message}
                  </span>
                )}
              </div>

              <div className="footer-honeypot" aria-hidden="true">
                <label htmlFor="feedback-website">Website</label>
                <input id="feedback-website" name="website" tabIndex={-1} autoComplete="off" />
              </div>

              <div className="footer-feedback-action">
                <button type="submit" disabled={status === "sending"}>
                  {status === "sending" ? (
                    <LoaderCircle className="footer-feedback-spinner" size={17} aria-hidden="true" />
                  ) : (
                    <ArrowRight size={17} aria-hidden="true" />
                  )}
                  {status === "sending" ? "Sending" : "Send feedback"}
                </button>
                <div className={`footer-feedback-status is-${status}`} aria-live="polite">
                  {status === "success" && (
                    <>
                      <CheckCircle2 size={15} aria-hidden="true" /> Feedback sent. Thank you.
                    </>
                  )}
                  {status === "error" && (
                    <>
                      <AlertCircle size={15} aria-hidden="true" /> {errorMessage}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
        </form>

        <div className="footer-wordmark-wrap" aria-hidden="true">
          <div className="footer-wordmark footer-wordmark-text">
            <span>Claude</span>Space
          </div>
        </div>
      </div>
    </footer>
  );
}
