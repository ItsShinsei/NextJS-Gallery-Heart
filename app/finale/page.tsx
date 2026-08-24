import SiteNav from "@/components/SiteNav";
import RevealWrapper from "@/components/RevealWrapper";

export default function FinalePage() {
  return (
    <main
      className="flex min-h-screen flex-col"
      style={{ background: "var(--bg)" }}
    >
      <SiteNav />

      <section className="mx-auto flex max-w-xl flex-1 flex-col items-center justify-center px-6 py-24 text-center">
        <RevealWrapper distance={20}>
          <p
            className="text-xs uppercase tracking-[0.2em]"
            style={{ color: "var(--muted)" }}
          >
            and, still —
          </p>
          <h1
            className="mt-5 font-display text-3xl italic leading-snug sm:text-4xl"
            style={{ color: "var(--ink)" }}
          >
            Replace this with whatever you want her to read last.
          </h1>
          <p
            className="mt-6 text-sm leading-relaxed"
            style={{ color: "var(--ink-muted)" }}
          >
            This is the payoff of the whole archive — write it yourself,
            take your time with it, and don&apos;t worry about matching the
            placeholder tone. This should sound like you, not like a
            template.
          </p>
        </RevealWrapper>
      </section>
    </main>
  );
}
