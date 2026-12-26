"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { consumeApplicationEmail } from "./application-prefill";

type ApplicantQuizFormProps = {
  initialEmail?: string;
  initialPlatforms?: string[];
};

type FormState =
  | { status: "idle"; message: string }
  | { status: "submitting"; message: string }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

const platforms = ["iOS", "Android", "Desktop web"];
const initialState: FormState = { status: "idle", message: "" };

export function ApplicantQuizForm({ initialEmail = "", initialPlatforms = [] }: ApplicantQuizFormProps) {
  const email = useRef<HTMLInputElement>(null);
  useEffect(() => {
    const pending = consumeApplicationEmail();
    if (pending && email.current && !email.current.value) email.current.value = pending;
  }, []);
  const [state, setState] = useState<FormState>(initialState);
  const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>(initialPlatforms);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);

    setState({ status: "submitting", message: "Saving your application..." });

    try {
      const response = await fetch("/api/access", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          about: String(formData.get("about") || ""),
          deviceDetails: String(formData.get("deviceDetails") || ""),
          email: String(formData.get("email") || ""),
          fullName: String(formData.get("fullName") || ""),
          location: String(formData.get("location") || ""),
          platforms: selectedPlatforms,
          preparednessLevel: String(formData.get("preparednessLevel") || ""),
          primaryUseCase: String(formData.get("primaryUseCase") || ""),
          socialProfileUrl: String(formData.get("socialProfileUrl") || ""),
        }),
      });

      const payload = (await response.json()) as { message?: string };

      if (!response.ok) {
        throw new Error(payload.message || "Unable to submit your application.");
      }

      document.dispatchEvent(new Event("application-received"));
      form.reset();
      setSelectedPlatforms([]);
      setState({
        status: "success",
        message: payload.message || "Application received. We’ll review it and send the right install path.",
      });
    } catch (error) {
      setState({
        status: "error",
        message: error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    }
  }

  function togglePlatform(platform: string) {
    setSelectedPlatforms((current) =>
      current.includes(platform) ? current.filter((item) => item !== platform) : [...current, platform],
    );
  }

  return (
    <form className="quiz-form" onSubmit={handleSubmit}>
      <div className="quiz-grid">
        <label>
          Full name
          <input defaultValue="" name="fullName" placeholder="Boaz Levin" required type="text" />
        </label>
        <label>
          Email
          <input ref={email} defaultValue={initialEmail} name="email" placeholder="name@domain.com" required type="email" />
        </label>
      </div>

      <label>
        Social profile
        <input
          defaultValue=""
          name="socialProfileUrl"
          placeholder="https://x.com/yourname or https://linkedin.com/in/you"
          required
          type="url"
        />
      </label>

      <div className="quiz-grid">
        <label>
          Location
          <input defaultValue="" name="location" placeholder="Austin, TX" required type="text" />
        </label>
        <label>
          Preparedness level
          <select defaultValue="" name="preparednessLevel" required>
            <option disabled value="">
              Choose one
            </option>
            <option value="curious">Curious beginner</option>
            <option value="active">Actively preparing</option>
            <option value="operator">Operator / field user</option>
            <option value="community">Community / mutual-aid leader</option>
          </select>
        </label>
      </div>

      <label>
        Which platforms do you want first?
        <div className="quiz-chip-row">
          {platforms.map((platform) => {
            const selected = selectedPlatforms.includes(platform);

            return (
              <button
                aria-pressed={selected}
                className={`quiz-chip ${selected ? "selected" : ""}`}
                key={platform}
                onClick={() => togglePlatform(platform)}
                type="button"
              >
                {platform}
              </button>
            );
          })}
        </div>
      </label>

      <label>
        Tell us about yourself
        <textarea
          name="about"
          placeholder="Who you are, what kind of work or environment you operate in, and why resilience matters to you."
          required
          rows={4}
        />
      </label>

      <label>
        What do you want FallbackGuide for?
        <textarea
          name="primaryUseCase"
          placeholder="Off-grid property, family preparedness, field operations, mutual aid, emergency response, remote travel..."
          required
          rows={4}
        />
      </label>

      <label>
        Device details
        <textarea
          name="deviceDetails"
          placeholder="Example: iPhone 15 Pro, iPad Mini, Android backup phone, MacBook in the cabin."
          required
          rows={3}
        />
      </label>

      <button className="btn primary quiz-submit" disabled={state.status === "submitting"} type="submit">
        {state.status === "submitting" ? "Submitting..." : "Submit application"}
      </button>

      {state.message ? (
        <p aria-live="polite" className={`quiz-message ${state.status === "error" ? "error" : ""}`}>
          {state.message}
        </p>
      ) : null}
    </form>
  );
}
