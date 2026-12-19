import { TransitionLink } from "@/components/lusion/PageTransition";

export default function NotFound() {
  return (
    <main className="inner-page" data-nav-theme="light">
      <section className="inner-hero">
        <h1>404</h1>
        <TransitionLink href="/">HOME</TransitionLink>
      </section>
    </main>
  );
}
