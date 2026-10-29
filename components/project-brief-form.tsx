"use client";

import { useEffect, useId, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ArrowUpRight from "lucide-react/dist/esm/icons/arrow-up-right.mjs";
import {
  PROJECT_TYPES,
  emptyProjectEnquiryInput,
  type ProjectEnquiryInput,
} from "@/lib/project-enquiry";
import { siteContent } from "@/data/site";
import styles from "./project-brief-form.module.css";

type FieldName = keyof ProjectEnquiryInput;

export function ProjectBriefForm({
  initialIdea = "",
  initialType = "",
}: {
  initialIdea?: string;
  initialType?: ProjectEnquiryInput["projectType"];
}) {
  const router = useRouter();
  const formId = useId();
  const [values, setValues] = useState<ProjectEnquiryInput>(() => ({
    ...emptyProjectEnquiryInput(),
    message: initialIdea,
    projectType: initialType,
  }));
  const [error, setError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<FieldName | null>(null);
  const [submitAttempt, setSubmitAttempt] = useState(0);
  const [pending, startTransition] = useTransition();
  const errorRef = useRef<HTMLParagraphElement>(null);
  const fieldRefs = useRef<Partial<Record<FieldName, HTMLElement | null>>>({});

  useEffect(() => {
    if (!error) return;
    if (errorField && fieldRefs.current[errorField]) {
      fieldRefs.current[errorField]?.focus();
      return;
    }
    errorRef.current?.focus();
  }, [error, errorField, submitAttempt]);

  const errorId = `${formId}-error`;
  const describe = (field: FieldName, extra?: string) =>
    [errorField === field ? errorId : null, extra].filter(Boolean).join(" ") ||
    undefined;

  function fieldError(field: FieldName) {
    return error && errorField === field ? (
      <p className={styles.fieldError} id={errorId} role="alert">
        {error}
      </p>
    ) : null;
  }

  function update<K extends FieldName>(
    field: K,
    value: ProjectEnquiryInput[K],
  ) {
    setValues((current) => ({ ...current, [field]: value }));
  }

  function validateClient(): boolean {
    if (values.name.trim().length < 2) {
      setError("Please enter your name.");
      setErrorField("name");
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Please use a valid email address.");
      setErrorField("email");
      return false;
    }
    if (!values.projectType) {
      setError("Please choose a project type.");
      setErrorField("projectType");
      return false;
    }
    if (!values.message.trim()) {
      setError("Please tell me what you need.");
      setErrorField("message");
      return false;
    }
    setError(null);
    setErrorField(null);
    return true;
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending) return;
    setSubmitAttempt((attempt) => attempt + 1);
    if (!validateClient()) return;

    startTransition(async () => {
      try {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(values),
        });

        const payload = (await response.json().catch(() => null)) as {
          message?: string;
          field?: FieldName;
        } | null;

        if (!response.ok) {
          setError(
            payload?.message ||
              "Something went wrong. Please try again or email me directly.",
          );
          setErrorField(payload?.field ?? null);
          return;
        }

        router.push("/project-submitted");
      } catch {
        setError("Network error. Please try again or email me directly.");
        setErrorField(null);
      }
    });
  }

  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 id={`${formId}-title`}>Project brief</h2>
        <p>
          Only your name, email, project type and a line about it are needed. I
          read every one myself.
        </p>
      </div>

      <form
        className={styles.form}
        onSubmit={handleSubmit}
        noValidate
        aria-labelledby={`${formId}-title`}
      >
        <div className={styles.honeypot} aria-hidden="true">
          <label htmlFor={`${formId}-company`}>Company</label>
          <input
            id={`${formId}-company`}
            name="company"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={values.company}
            onChange={(event) => update("company", event.target.value)}
          />
        </div>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor={`${formId}-name`}>Name</label>
            <input
              id={`${formId}-name`}
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={80}
              value={values.name}
              aria-invalid={errorField === "name"}
              aria-describedby={describe("name")}
              ref={(node) => {
                fieldRefs.current.name = node;
              }}
              onChange={(event) => update("name", event.target.value)}
            />
            {fieldError("name")}
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-email`}>Email</label>
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              autoComplete="email"
              inputMode="email"
              spellCheck={false}
              required
              maxLength={254}
              value={values.email}
              aria-invalid={errorField === "email"}
              aria-describedby={describe("email")}
              ref={(node) => {
                fieldRefs.current.email = node;
              }}
              onChange={(event) => update("email", event.target.value)}
            />
            {fieldError("email")}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-business`}>
            Business <span className={styles.optional}>(optional)</span>
          </label>
          <input
            id={`${formId}-business`}
            name="business"
            type="text"
            autoComplete="organization"
            maxLength={120}
            placeholder="Studio, shop, practice…"
            value={values.business}
            aria-invalid={errorField === "business"}
            aria-describedby={describe("business")}
            ref={(node) => {
              fieldRefs.current.business = node;
            }}
            onChange={(event) => update("business", event.target.value)}
          />
          {fieldError("business")}
        </div>

        <fieldset
          className={styles.choiceGroup}
          data-invalid={errorField === "projectType" || undefined}
          aria-describedby={describe("projectType")}
          aria-invalid={errorField === "projectType"}
        >
          <legend>Project type</legend>
          <div className={styles.choices}>
            {PROJECT_TYPES.map((type, index) => (
              <label key={type.value} className={styles.choice}>
                <input
                  type="radio"
                  name="projectType"
                  value={type.value}
                  required
                  checked={values.projectType === type.value}
                  ref={
                    index === 0
                      ? (node) => {
                          fieldRefs.current.projectType = node;
                        }
                      : undefined
                  }
                  onChange={() => update("projectType", type.value)}
                />
                <span>{type.label}</span>
              </label>
            ))}
          </div>
          {fieldError("projectType")}
        </fieldset>

        <div className={styles.fieldRow}>
          <div className={styles.field}>
            <label htmlFor={`${formId}-timeline`}>
              Timeline <span className={styles.optional}>(optional)</span>
            </label>
            <input
              id={`${formId}-timeline`}
              name="timeline"
              type="text"
              maxLength={80}
              placeholder="ASAP, next month…"
              value={values.timeline}
              aria-invalid={errorField === "timeline"}
              aria-describedby={describe("timeline")}
              ref={(node) => {
                fieldRefs.current.timeline = node;
              }}
              onChange={(event) => update("timeline", event.target.value)}
            />
            {fieldError("timeline")}
          </div>

          <div className={styles.field}>
            <label htmlFor={`${formId}-website`}>
              Current website{" "}
              <span className={styles.optional}>(optional)</span>
            </label>
            <input
              id={`${formId}-website`}
              name="website"
              type="url"
              inputMode="url"
              maxLength={200}
              placeholder="yoursite.co.za"
              value={values.website}
              aria-invalid={errorField === "website"}
              aria-describedby={describe("website")}
              ref={(node) => {
                fieldRefs.current.website = node;
              }}
              onChange={(event) => update("website", event.target.value)}
            />
            {fieldError("website")}
          </div>
        </div>

        <div className={styles.field}>
          <label htmlFor={`${formId}-message`}>What do you need?</label>
          <textarea
            id={`${formId}-message`}
            name="message"
            required
            maxLength={4000}
            placeholder="Goals, pages, audience, where you are now…"
            value={values.message}
            aria-invalid={errorField === "message"}
            aria-describedby={describe("message", `${formId}-message-hint`)}
            ref={(node) => {
              fieldRefs.current.message = node;
            }}
            onChange={(event) => update("message", event.target.value)}
          />
          {fieldError("message")}
          <p className={styles.hint} id={`${formId}-message-hint`}>
            A sentence is fine. I’ll ask for more if needed.
          </p>
        </div>

        {error && (!errorField || errorField === "company") ? (
          <p
            className={styles.error}
            id={errorId}
            role="alert"
            tabIndex={-1}
            ref={errorRef}
          >
            {error} <a href={siteContent.contact.emailHref}>Email me</a>
          </p>
        ) : null}

        <button
          className={styles.submit}
          type="submit"
          disabled={pending}
          aria-busy={pending}
        >
          {pending ? "Sending…" : "Send project brief"}
          {pending ? null : <ArrowUpRight aria-hidden="true" />}
        </button>

        <p className={styles.footnote}>
          Prefer email?{" "}
          <a href={siteContent.contact.emailHref}>
            {siteContent.contact.emailLabel}
          </a>
        </p>
      </form>
    </div>
  );
}
