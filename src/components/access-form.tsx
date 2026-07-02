"use client";

import { FormEvent, useState } from "react";

type FormState =
  | { status: "idle"; message: string }
  | { status: "submitting"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const initialState: FormState = { status: "idle", message: "" };

export function AccessForm() {
  const [state, setState] = useState<FormState>(initialState);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setState({ status: "submitting", message: "Securing your pilot request..." });

    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: String(formData.get("name") || ""),
          email: String(formData.get("email") || ""),
          useCase: String(formData.get("useCase") || ""),
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit your request.");
      }

      form.reset();
      setState({
        status: "success",
        message: payload.message || "You're on the list. We'll reach out with pilot access details.",
      });
    } catch (error) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  }

  return (
    <form className="access-form" onSubmit={handleSubmit}>
      <div className="form-grid">
        <label>
          Name
          <input name="name" type="text" placeholder="Boaz Levin" required />
        </label>
        <label>
          Email
          <input name="email" type="email" placeholder="you@domain.com" required />
        </label>
      </div>

      <label>
        Primary use case
        <textarea
          name="useCase"
          rows={4}
          placeholder="Off-grid cabin, emergency response, homestead operations, field repairs..."
          required
        />
      </label>

      <button disabled={state.status === "submitting"} type="submit">
        {state.status === "submitting" ? "Submitting..." : "Request early access"}
      </button>

      {state.message ? (
        <p
          aria-live="polite"
          className={state.status === "error" ? "form-message error" : "form-message"}
        >
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
