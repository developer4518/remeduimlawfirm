"use client";

import { ArrowUpRight } from "lucide-react";
import type { FormEvent } from "react";
import { firm } from "@/lib/content";

export function AppointmentForm() {
  const minimumDate = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  function requestAppointment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const enquiry = String(data.get("enquiry") || "").trim();
    const message = [
      "Hello Remedium Law Firm, I would like to request an appointment.",
      "",
      "Service: Free Initial Consultation",
      "Consultation fee: Free (initial conversation only)",
      `Name: ${String(data.get("name")).trim()}`,
      `Mobile: +91 ${data.get("phone")}`,
      `Preferred date: ${data.get("date")} (India)`,
      `Preferred time: ${data.get("time")} IST`,
      ...(enquiry ? [`Brief enquiry: ${enquiry}`] : []),
      "",
      "Please confirm availability and the appointment time. Thank you.",
    ].join("\n");
    window.location.assign(
      `https://wa.me/${firm.whatsapp}?text=${encodeURIComponent(message)}`,
    );
  }

  return (
    <div className="consultation-booking" id="consultation-booking">
      <div className="consultation-booking-heading">
        <div>
          <p className="eyebrow">FREE INITIAL CONSULTATION</p>
          <h3 id="appointment-form-heading">Request your appointment.</h3>
        </div>
        <p id="appointment-description">
          Choose your preferred time. The firm will confirm availability on
          WhatsApp.
        </p>
      </div>
      <form
        onSubmit={requestAppointment}
        aria-labelledby="appointment-form-heading"
      >
        <div className="appointment-fields">
          <label>
            Your name
            <input
              name="name"
              autoComplete="name"
              placeholder="Full name"
              maxLength={80}
              required
            />
          </label>
          <label>
            Mobile number
            <input
              name="phone"
              type="tel"
              inputMode="numeric"
              autoComplete="tel-national"
              placeholder="10-digit mobile number"
              pattern="[6-9][0-9]{9}"
              maxLength={10}
              title="Enter a 10-digit Indian mobile number."
              required
            />
          </label>
          <label>
            Preferred date
            <input name="date" type="date" min={minimumDate} required />
          </label>
          <label>
            Preferred time (IST)
            <input name="time" type="time" required />
          </label>
          <label className="appointment-enquiry">
            Brief enquiry (optional)
            <textarea
              name="enquiry"
              rows={3}
              maxLength={500}
              placeholder="A short description of what you would like to discuss. Please avoid sensitive details."
            />
          </label>
        </div>
        <div className="appointment-submit">
          <button className="button" type="submit">
            Request appointment on WhatsApp <ArrowUpRight size={17} />
          </button>
          <p>
            WhatsApp opens with your details for {firm.phone}. Tap Send there to
            share your request. Your appointment is confirmed by the firm.
          </p>
        </div>
      </form>
    </div>
  );
}
