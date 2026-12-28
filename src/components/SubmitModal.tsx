import { useEffect, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import { createPortal } from "react-dom";
import { CATEGORIES, FEATURES } from "../data";
import type { SubmissionInput } from "../lib";
import {
  CONTACT_EMAIL,
  NEW_ISSUE_URL,
  REPO_SLUG,
  buildSubmissionIssueUrl,
  buildSubmissionMarkdown,
  parseTags,
  validateSubmission,
} from "../lib";
import type { Category, Feature } from "../types";
import { Icon } from "./Icon";

const EMPTY_FORM: SubmissionInput = {
  title: "",
  makerName: "",
  tagline: "",
  description: "",
  repoUrl: "",
  demoUrl: "",
  category: "",
  tags: "",
  features: [],
};

const FIELD_ORDER: (keyof SubmissionInput)[] = [
  "title",
  "makerName",
  "tagline",
  "repoUrl",
  "demoUrl",
  "description",
  "category",
  "tags",
  "features",
];

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

interface SubmitModalProps {
  onClose: () => void;
  onCopy: (text: string, message: string) => void;
  onNotify: (message: string) => void;
}

export function SubmitModal({ onClose, onCopy, onNotify }: SubmitModalProps) {
  const [form, setForm] = useState<SubmissionInput>(EMPTY_FORM);
  const [touched, setTouched] = useState<Partial<Record<keyof SubmissionInput, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const dialogRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const closeRef = useRef(onClose);
  closeRef.current = onClose;

  useEffect(() => {
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    nameRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeRef.current();
        return;
      }
      if (event.key !== "Tab") return;
      const dialog = dialogRef.current;
      if (!dialog) return;
      const focusable = Array.from(dialog.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (element) => element.offsetParent !== null,
      );
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active = document.activeElement;
      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      window.setTimeout(() => {
        if (dialogRef.current?.isConnected) return;
        const fallback = document.querySelector<HTMLElement>(".header-submit");
        const target =
          previouslyFocused && previouslyFocused !== document.body && previouslyFocused.isConnected
            ? previouslyFocused
            : fallback;
        target?.focus?.();
      }, 0);
    };
  }, []);

  const errors = validateSubmission(form);
  const showError = (key: keyof SubmissionInput) => Boolean((submitted || touched[key]) && errors[key]);

  const update = <K extends keyof SubmissionInput>(key: K, value: SubmissionInput[K]) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  const markTouched = (key: keyof SubmissionInput) => {
    setTouched((current) => ({ ...current, [key]: true }));
  };

  const handleChange =
    (key: "title" | "makerName" | "tagline" | "description" | "repoUrl" | "demoUrl" | "tags") =>
    (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      update(key, event.target.value);
    };

  const toggleFeature = (feature: Feature) => {
    setForm((current) => {
      const exists = current.features.includes(feature);
      if (exists) {
        return { ...current, features: current.features.filter((item) => item !== feature) };
      }
      if (current.features.length >= 4) return current;
      return { ...current, features: [...current.features, feature] };
    });
    markTouched("features");
  };

  const validateAndFocus = (): boolean => {
    setSubmitted(true);
    const nextErrors = validateSubmission(form);
    const firstInvalid = FIELD_ORDER.find((key) => nextErrors[key]);
    if (firstInvalid) {
      const field = formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`);
      field?.focus();
      return false;
    }
    return true;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateAndFocus()) return;
    const issueUrl = buildSubmissionIssueUrl(form);
    window.open(issueUrl, "_blank", "noopener,noreferrer");
    onNotify("Opened a pre-filled GitHub issue in a new tab.");
    onClose();
  };

  const handleCopyMarkdown = () => {
    if (!validateAndFocus()) return;
    onCopy(buildSubmissionMarkdown(form), "Submission Markdown copied.");
  };

  const tagCount = parseTags(form.tags).length;
  const errorId = (key: keyof SubmissionInput) => `submit-${key}-error`;

  const fieldError = (key: keyof SubmissionInput) =>
    showError(key) ? (
      <p className="field-error" id={errorId(key)} role="alert">
        {errors[key]}
      </p>
    ) : null;

  return createPortal(
    <div
      className="modal-backdrop"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="submit-title"
        aria-describedby="submit-desc"
        ref={dialogRef}
      >
        <div className="modal-head">
          <div>
            <p className="mono-label">GitHub issue</p>
            <h2 id="submit-title">Submit a project.</h2>
            <p id="submit-desc" className="modal-sub">
              Fill out the fields below to open a pre-filled GitHub issue in{" "}
              <a className="inline-link" href={NEW_ISSUE_URL} target="_blank" rel="noreferrer">
                {REPO_SLUG}
              </a>
              . Real Blood projects are reviewed and added by hand. Prefer email?{" "}
              <a className="inline-link" href={`mailto:${CONTACT_EMAIL}`}>
                {CONTACT_EMAIL}
              </a>
              .
            </p>
          </div>
          <button type="button" className="modal-close" aria-label="Close submit dialog" onClick={onClose}>
            <Icon name="close" size={20} />
          </button>
        </div>

        <form className="submit-form" ref={formRef} onSubmit={handleSubmit} noValidate autoComplete="off">
          <div className="form-row">
            <div className="field">
              <label htmlFor="submit-title-input">
                Project name <span aria-hidden="true">*</span>
              </label>
              <input
                ref={nameRef}
                id="submit-title-input"
                name="title"
                type="text"
                value={form.title}
                onChange={handleChange("title")}
                onBlur={() => markTouched("title")}
                maxLength={60}
                placeholder="e.g. Drop Ledger"
                autoComplete="off"
                aria-invalid={showError("title")}
                aria-describedby={showError("title") ? errorId("title") : undefined}
              />
              {fieldError("title")}
            </div>
            <div className="field">
              <label htmlFor="submit-maker">
                Maker / team <span aria-hidden="true">*</span>
              </label>
              <input
                id="submit-maker"
                name="makerName"
                type="text"
                value={form.makerName}
                onChange={handleChange("makerName")}
                onBlur={() => markTouched("makerName")}
                maxLength={50}
                placeholder="Your name or studio"
                autoComplete="off"
                aria-invalid={showError("makerName")}
                aria-describedby={showError("makerName") ? errorId("makerName") : undefined}
              />
              {fieldError("makerName")}
            </div>
          </div>

          <div className="field">
            <div className="label-row">
              <label htmlFor="submit-tagline">
                Tagline <span aria-hidden="true">*</span>
              </label>
              <span className="char-count">{form.tagline.length}/90</span>
            </div>
            <input
              id="submit-tagline"
              name="tagline"
              type="text"
              value={form.tagline}
              onChange={handleChange("tagline")}
              onBlur={() => markTouched("tagline")}
              maxLength={90}
              placeholder="One line. What does it do?"
              autoComplete="off"
              aria-invalid={showError("tagline")}
              aria-describedby={showError("tagline") ? errorId("tagline") : undefined}
            />
            {fieldError("tagline")}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="submit-repo">
                Source URL <span aria-hidden="true">*</span>
              </label>
              <input
                id="submit-repo"
                name="repoUrl"
                type="url"
                inputMode="url"
                value={form.repoUrl}
                onChange={handleChange("repoUrl")}
                onBlur={() => markTouched("repoUrl")}
                placeholder="https://github.com/you/project"
                autoComplete="off"
                aria-invalid={showError("repoUrl")}
                aria-describedby={showError("repoUrl") ? errorId("repoUrl") : undefined}
              />
              {fieldError("repoUrl")}
            </div>
            <div className="field">
              <label htmlFor="submit-demo">Live URL (optional)</label>
              <input
                id="submit-demo"
                name="demoUrl"
                type="url"
                inputMode="url"
                value={form.demoUrl}
                onChange={handleChange("demoUrl")}
                onBlur={() => markTouched("demoUrl")}
                placeholder="https://your-project.dev"
                autoComplete="off"
                aria-invalid={showError("demoUrl")}
                aria-describedby={showError("demoUrl") ? errorId("demoUrl") : undefined}
              />
              {fieldError("demoUrl")}
            </div>
          </div>

          <div className="field">
            <div className="label-row">
              <label htmlFor="submit-description">
                What does it do? <span aria-hidden="true">*</span>
              </label>
              <span className="char-count">{form.description.length}/600</span>
            </div>
            <textarea
              id="submit-description"
              name="description"
              rows={4}
              value={form.description}
              onChange={handleChange("description")}
              onBlur={() => markTouched("description")}
              maxLength={600}
              placeholder="What it does and which Blood features it uses."
              aria-invalid={showError("description")}
              aria-describedby={showError("description") ? errorId("description") : undefined}
            />
            {fieldError("description")}
          </div>

          <div className="form-row">
            <div className="field">
              <label htmlFor="submit-category">
                Category <span aria-hidden="true">*</span>
              </label>
              <select
                id="submit-category"
                name="category"
                value={form.category}
                onChange={(event) => {
                  update("category", event.target.value as Category | "");
                  markTouched("category");
                }}
                onBlur={() => markTouched("category")}
                aria-invalid={showError("category")}
                aria-describedby={showError("category") ? errorId("category") : undefined}
              >
                <option value="">Pick one</option>
                {CATEGORIES.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {fieldError("category")}
            </div>
            <div className="field">
              <div className="label-row">
                <label htmlFor="submit-tags">Tags (comma-separated)</label>
                <span className="char-count">{tagCount}/5</span>
              </div>
              <input
                id="submit-tags"
                name="tags"
                type="text"
                value={form.tags}
                onChange={handleChange("tags")}
                onBlur={() => markTouched("tags")}
                placeholder="WASM, CLI, graphics"
                autoComplete="off"
                aria-invalid={showError("tags")}
                aria-describedby={showError("tags") ? errorId("tags") : undefined}
              />
              {fieldError("tags")}
            </div>
          </div>

          <fieldset className="field field-features">
            <legend>Blood features used (up to 4)</legend>
            <div className="feature-checks">
              {FEATURES.map((feature) => {
                const checked = form.features.includes(feature);
                const disabled = !checked && form.features.length >= 4;
                return (
                  <button
                    key={feature}
                    type="button"
                    name={feature === FEATURES[0] ? "features" : undefined}
                    role="checkbox"
                    aria-checked={checked}
                    className={`feature-check${checked ? " is-checked" : ""}`}
                    disabled={disabled}
                    onClick={() => toggleFeature(feature)}
                  >
                    <span className="feature-check-box" aria-hidden="true">
                      {checked && <Icon name="check" size={12} />}
                    </span>
                    {feature}
                  </button>
                );
              })}
            </div>
            {fieldError("features")}
          </fieldset>

          <div className="modal-foot">
            <a className="text-link modal-foot-link" href={NEW_ISSUE_URL} target="_blank" rel="noreferrer">
              Open issue form <Icon name="arrow-up-right" size={13} />
            </a>
            <div className="modal-foot-actions">
              <button type="button" className="btn btn--ghost" onClick={handleCopyMarkdown}>
                <Icon name="copy" size={15} /> Copy Markdown
              </button>
              <button type="submit" className="btn btn--accent">
                Open GitHub issue <Icon name="arrow-up-right" size={16} />
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>,
    document.body,
  );
}
