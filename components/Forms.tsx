"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { ChangeEvent, FormEvent } from "react";

const DEMO_NOTE = "Demo only. Nothing is sent to an external service.";
const PHONE_PATTERN = "\\+?[0-9 ]{7,20}";
const MAX_REFERENCE_SIZE = 5_000_000;

function tomorrowAsLocalDate() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const year = tomorrow.getFullYear();
  const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
  const day = String(tomorrow.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

type BespokeDetails = {
  jewelleryType: string;
  metal: string;
  diamondShape: string;
  budget: string;
  design: string;
  name: string;
  email: string;
  phone: string;
  agreed: boolean;
};

const initialBespokeDetails: BespokeDetails = {
  jewelleryType: "",
  metal: "",
  diamondShape: "",
  budget: "",
  design: "",
  name: "",
  email: "",
  phone: "",
  agreed: false,
};

type BespokeFormProps = { onComplete?: () => void };

export function BespokeForm({ onComplete }: BespokeFormProps) {
  const id = useId();
  const phoneRef = useRef<HTMLInputElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [details, setDetails] = useState<BespokeDetails>(initialBespokeDetails);
  const [reference, setReference] = useState<File | null>(null);
  const [referenceError, setReferenceError] = useState("");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submittedDetails, setSubmittedDetails] = useState<BespokeDetails | null>(null);

  useEffect(() => {
    if (!reference) {
      setPreviewUrl(null);
      return;
    }

    const objectUrl = URL.createObjectURL(reference);
    setPreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [reference]);

  const fieldId = (name: string) => `${id}-${name}`;
  const update = (name: keyof BespokeDetails, value: string | boolean) => {
    setDetails((current) => ({ ...current, [name]: value }));
  };

  const handleReferenceChange = (event: ChangeEvent<HTMLInputElement>) => {
    const selected = event.target.files?.[0] ?? null;
    setReferenceError("");

    if (!selected) {
      setReference(null);
      return;
    }
    if (!selected.type.startsWith("image/")) {
      setReference(null);
      setReferenceError("Choose an image file for your reference.");
      event.target.value = "";
      return;
    }
    if (selected.size > MAX_REFERENCE_SIZE) {
      setReference(null);
      setReferenceError("Choose an image that is 5 MB or smaller.");
      event.target.value = "";
      return;
    }

    setReference(selected);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const phone = phoneRef.current;
    const digits = details.phone.replace(/\D/g, "").length;
    const phoneIsValid = /^\+?[0-9 ]+$/.test(details.phone) && digits >= 7 && digits <= 15;

    if (phone) {
      phone.setCustomValidity(
        phoneIsValid ? "" : "Enter 7 to 15 digits; you may use a leading + and spaces.",
      );
      if (!phoneIsValid) {
        phone.reportValidity();
        return;
      }
    }

    setSubmittedDetails({ ...details });
    onComplete?.();
  };

  const createAnother = () => {
    setSubmittedDetails(null);
    setDetails(initialBespokeDetails);
    setReference(null);
    setReferenceError("");
    if (fileInputRef.current) fileInputRef.current.value = "";
    if (phoneRef.current) phoneRef.current.setCustomValidity("");
  };

  if (submittedDetails) {
    return (
      <section className="success-state" aria-live="polite">
        <p className="eyebrow">Bespoke design</p>
        <h2>Your vision is taking shape.</h2>
        <p>
          Your details are shown here for this demo only; nothing was sent to an
          external service.
        </p>
        <dl>
          <div><dt>Jewellery</dt><dd>{submittedDetails.jewelleryType}</dd></div>
          <div><dt>Metal</dt><dd>{submittedDetails.metal}</dd></div>
          <div><dt>Diamond shape</dt><dd>{submittedDetails.diamondShape}</dd></div>
          <div><dt>Budget</dt><dd>{submittedDetails.budget}</dd></div>
          <div><dt>Design notes</dt><dd>{submittedDetails.design}</dd></div>
        </dl>
        {previewUrl && reference && (
          <figure className="reference-preview">
            {/* The object URL is temporary and revoked when the selected file changes or this form unmounts. */}
            <img src={previewUrl} alt={`Selected reference: ${reference.name}`} />
            <figcaption>{reference.name}</figcaption>
          </figure>
        )}
        <button className="button button-dark" type="button" onClick={createAnother}>
          Create another design
        </button>
      </section>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={fieldId("jewellery-type")}>Jewellery type</label>
        <select
          className="input"
          id={fieldId("jewellery-type")}
          value={details.jewelleryType}
          onChange={(event) => update("jewelleryType", event.target.value)}
          required
        >
          <option value="" disabled>Select a piece</option>
          <option>Ring</option>
          <option>Earrings</option>
          <option>Necklace</option>
          <option>Bracelet</option>
          <option>Pendant</option>
          <option>Other</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor={fieldId("metal")}>Metal</label>
        <select
          className="input"
          id={fieldId("metal")}
          value={details.metal}
          onChange={(event) => update("metal", event.target.value)}
          required
        >
          <option value="" disabled>Select a metal</option>
          <option>Yellow gold</option>
          <option>White gold</option>
          <option>Rose gold</option>
          <option>Platinum</option>
          <option>Undecided</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor={fieldId("diamond-shape")}>Diamond shape</label>
        <select
          className="input"
          id={fieldId("diamond-shape")}
          value={details.diamondShape}
          onChange={(event) => update("diamondShape", event.target.value)}
          required
        >
          <option value="" disabled>Select a shape</option>
          <option>Round</option>
          <option>Oval</option>
          <option>Emerald</option>
          <option>Cushion</option>
          <option>Pear</option>
          <option>Princess</option>
          <option>Marquise</option>
          <option>Asscher</option>
          <option>Heart</option>
          <option>Other / undecided</option>
        </select>
      </div>
      <div className="field">
        <label htmlFor={fieldId("budget")}>Budget</label>
        <select
          className="input"
          id={fieldId("budget")}
          value={details.budget}
          onChange={(event) => update("budget", event.target.value)}
          required
        >
          <option value="" disabled>Select a budget range</option>
          <option>Under 50,000</option>
          <option>50,000–1,00,000</option>
          <option>1,00,000–2,50,000</option>
          <option>Over 2,50,000</option>
          <option>Prefer to discuss</option>
        </select>
      </div>
      <div className="field field-full">
        <label htmlFor={fieldId("design")}>Design preferences</label>
        <textarea
          className="input"
          id={fieldId("design")}
          value={details.design}
          onChange={(event) => update("design", event.target.value)}
          rows={4}
          required
        />
      </div>
      <div className="field field-full">
        <label htmlFor={fieldId("reference")}>Reference image (optional)</label>
        <input
          className="input"
          id={fieldId("reference")}
          ref={fileInputRef}
          type="file"
          accept="image/*"
          aria-describedby={fieldId("reference-note")}
          onChange={handleReferenceChange}
        />
        <small className="form-note" id={fieldId("reference-note")}>
          Image files only, up to 5 MB. The preview stays in this page and is not uploaded.
        </small>
        {referenceError && <p className="form-note" role="alert">{referenceError}</p>}
        {previewUrl && reference && (
          <figure className="reference-preview">
            <img src={previewUrl} alt={`Preview of ${reference.name}`} />
            <figcaption>{reference.name}</figcaption>
          </figure>
        )}
      </div>
      <div className="field">
        <label htmlFor={fieldId("name")}>Name</label>
        <input
          className="input"
          id={fieldId("name")}
          name="name"
          autoComplete="name"
          value={details.name}
          onChange={(event) => update("name", event.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor={fieldId("email")}>Email</label>
        <input
          className="input"
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          value={details.email}
          onChange={(event) => update("email", event.target.value)}
          required
        />
      </div>
      <div className="field field-full">
        <label htmlFor={fieldId("phone")}>Phone</label>
        <input
          className="input"
          id={fieldId("phone")}
          ref={phoneRef}
          name="phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          pattern={PHONE_PATTERN}
          title="Use 7 to 15 digits; a leading + and spaces are allowed."
          value={details.phone}
          onChange={(event) => {
            update("phone", event.target.value);
            phoneRef.current?.setCustomValidity("");
          }}
          required
        />
      </div>
      <div className="field field-full">
        <label className="consent-label" htmlFor={fieldId("agree")}>
          <input
            id={fieldId("agree")}
            type="checkbox"
            checked={details.agreed}
            onChange={(event) => update("agreed", event.target.checked)}
            required
          />
          <span>I understand this is a demo local submission.</span>
        </label>
      </div>
      <p className="form-note field-full">{DEMO_NOTE}</p>
      <div className="field-full">
        <button className="button button-dark" type="submit">Share your design</button>
      </div>
    </form>
  );
}

type AppointmentDetails = {
  name: string;
  email: string;
  date: string;
  time: string;
  visitType: string;
};

const initialAppointmentDetails: AppointmentDetails = {
  name: "",
  email: "",
  date: "",
  time: "",
  visitType: "",
};

type AppointmentFormProps = { onComplete?: () => void };

export function AppointmentForm({ onComplete }: AppointmentFormProps) {
  const id = useId();
  const [details, setDetails] = useState<AppointmentDetails>(initialAppointmentDetails);
  const [minimumDate, setMinimumDate] = useState("");
  const [confirmation, setConfirmation] = useState<AppointmentDetails | null>(null);

  useEffect(() => {
    setMinimumDate(tomorrowAsLocalDate());
  }, []);

  const fieldId = (name: string) => `${id}-${name}`;
  const update = (name: keyof AppointmentDetails, value: string) => {
    setDetails((current) => ({ ...current, [name]: value }));
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setConfirmation({ ...details });
    onComplete?.();
  };
  const chooseAnotherTime = () => {
    setConfirmation(null);
    setDetails(initialAppointmentDetails);
  };

  if (confirmation) {
    const dateLabel = new Intl.DateTimeFormat(undefined, { dateStyle: "long" }).format(
      new Date(`${confirmation.date}T12:00:00`),
    );
    return (
      <section className="success-state" aria-live="polite">
        <p className="eyebrow">Private appointment</p>
        <h2>A moment, just for you.</h2>
        <p>
          Demo request for <strong>{dateLabel}</strong> at <strong>{confirmation.time}</strong>
          {" "}({confirmation.visitType}).
        </p>
        <p>This is not a booking with a real store; nothing was sent externally.</p>
        <button className="button button-dark" type="button" onClick={chooseAnotherTime}>
          Choose another time
        </button>
      </section>
    );
  }

  return (
    <form className="form-grid" onSubmit={handleSubmit}>
      <div className="field">
        <label htmlFor={fieldId("name")}>Name</label>
        <input
          className="input"
          id={fieldId("name")}
          name="name"
          autoComplete="name"
          value={details.name}
          onChange={(event) => update("name", event.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor={fieldId("email")}>Email</label>
        <input
          className="input"
          id={fieldId("email")}
          name="email"
          type="email"
          autoComplete="email"
          value={details.email}
          onChange={(event) => update("email", event.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor={fieldId("date")}>Date</label>
        <input
          className="input"
          id={fieldId("date")}
          name="date"
          type="date"
          min={minimumDate || undefined}
          value={details.date}
          onChange={(event) => update("date", event.target.value)}
          required
        />
      </div>
      <div className="field">
        <label htmlFor={fieldId("time")}>Time</label>
        <select
          className="input"
          id={fieldId("time")}
          value={details.time}
          onChange={(event) => update("time", event.target.value)}
          required
        >
          <option value="" disabled>Select a time</option>
          <option>10:00</option>
          <option>11:30</option>
          <option>14:00</option>
          <option>16:00</option>
          <option>17:30</option>
        </select>
      </div>
      <div className="field field-full">
        <label htmlFor={fieldId("visit-type")}>Visit type</label>
        <select
          className="input"
          id={fieldId("visit-type")}
          value={details.visitType}
          onChange={(event) => update("visitType", event.target.value)}
          required
        >
          <option value="" disabled>Select a visit type</option>
          <option>Boutique</option>
          <option>Video</option>
        </select>
      </div>
      <p className="form-note field-full">{DEMO_NOTE} A completed form is not a real-store booking.</p>
      <div className="field-full">
        <button className="button button-dark" type="submit">Request a time</button>
      </div>
    </form>
  );
}

type ProfileFormProps = { onComplete?: () => void };

export function ProfileForm({ onComplete }: ProfileFormProps) {
  const id = useId();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [signedInName, setSignedInName] = useState<string | null>(null);

  const startOver = () => {
    setName("");
    setEmail("");
    setSignedInName(null);
  };
  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSignedInName(name.trim());
    onComplete?.();
  };

  return (
    <section>
      <p className="eyebrow">Account</p>
      <h2>Your private collection.</h2>
      {signedInName !== null ? (
        <div className="success-state" aria-live="polite">
          <h3>Welcome, {signedInName}.</h3>
          <p>
            This was a simulated sign-in for the demo. No real authentication was
            performed, and your details were not stored.
          </p>
          <button className="button button-dark" type="button" onClick={startOver}>
            Return to sign in
          </button>
        </div>
      ) : (
        <form className="form-grid" onSubmit={handleSubmit}>
          <div className="field field-full">
            <label htmlFor={`${id}-name`}>Name</label>
            <input
              className="input"
              id={`${id}-name`}
              name="name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              required
            />
          </div>
          <div className="field field-full">
            <label htmlFor={`${id}-email`}>Email</label>
            <input
              className="input"
              id={`${id}-email`}
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>
          <p className="form-note field-full">{DEMO_NOTE} This form does not authenticate you.</p>
          <div className="field-full">
            <button className="button button-dark" type="submit">Sign in (demo)</button>
          </div>
        </form>
      )}
    </section>
  );
}
