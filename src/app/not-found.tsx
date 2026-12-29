import { ButtonLink } from "@/components/ui";
import { Visual } from "@/components/visual";
export default function NotFound() {
  return (
    <section className="container section not-found">
      <div>
        <p className="eyebrow">404 / PAGE NOT FOUND</p>
        <h1>
          A different
          <br />
          <em>way forward.</em>
        </h1>
        <p>
          We couldn’t find this page. Let’s take you back to familiar ground.
        </p>
        <ButtonLink href="/">Return to home</ButtonLink>
      </div>
      <Visual variant={12} />
    </section>
  );
}
