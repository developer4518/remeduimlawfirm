import Image from "next/image";
import { Check, MessagesSquare } from "lucide-react";
import { AppointmentButton } from "./appointment-dialog";

export function ConsultationSection() {
  return (
    <section
      className="container consultation-section"
      id="initial-consultation"
      aria-labelledby="consultation-heading"
    >
      <div className="consultation-image">
        <Image
          src="/images/initial-consultation.png"
          alt="Illustrative scene of a legal consultation across a desk"
          fill
          sizes="(max-width: 767px) 100vw, 45vw"
        />
        <div className="consultation-image-caption">
          <MessagesSquare size={28} strokeWidth={1.3} />
          <p>
            A conversation.
            <br />A clearer starting point.
          </p>
        </div>
      </div>
      <div className="consultation-copy">
        <p className="eyebrow">LET’S TALK</p>
        <h2 id="consultation-heading">Free consultation.</h2>
        <p className="consultation-description">
          Make space for your questions. Start with a focused conversation about
          your circumstances and a possible next step.
        </p>
        <div className="consultation-price">
          <span>Free</span>
          <div>
            <strong>Initial consultation</strong>
            <p>No fee for the first conversation</p>
          </div>
        </div>
        <ul className="consultation-inclusions">
          {[
            "Share the background to your legal question",
            "Ask your initial questions",
            "Discuss how to take the next step",
          ].map((item) => (
            <li key={item}>
              <Check size={17} />
              {item}
            </li>
          ))}
        </ul>
        <AppointmentButton />
        <p className="consultation-booking-note">
          Choose your preferred time in the appointment form.
        </p>
        <p className="consultation-scope">
          Your initial consultation is free. Any further legal work is discussed
          and agreed separately.
        </p>
      </div>
    </section>
  );
}
