import { PageHero } from "@/components/ui";
export default function NotFound() {
  return (
    <PageHero
      eyebrow="404 / PAGE NOT FOUND"
      title="A different way forward."
      description="We couldn’t find this page. Let’s take you back to familiar ground."
      imageSrc="/images/courthouse.png"
      actionHref="/"
      actionLabel="Return to home"
    />
  );
}
