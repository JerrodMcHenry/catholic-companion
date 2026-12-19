// Crisis guidance. "full" appears above search results when a search signals suicidal thoughts,
// self-harm, abuse, or danger; "brief" is a calm, always-visible line on topics where people in pain
// often land, so the guidance never sits only behind "Learn more".

const link = "font-semibold text-feature-ink underline underline-offset-2";

export function CrisisNotice({ variant }: { variant: "full" | "brief" | "quiet" | "subject" }) {
  // F3B, provisional until clinical review: a short, calm support line for searches that mention suicide or
  // self-harm without a personal disclosure (lib/crisis.ts: isSensitiveSubject). It does not assume the reader is
  // in crisis, and it never replaces the full notice.
  if (variant === "subject") {
    return (
      <aside aria-label="Support" className="mt-4 rounded-2xl border border-feature-line bg-feature px-5 py-4 leading-relaxed text-ink">
        If you or someone you know is struggling with thoughts of suicide or self-harm, support is available. In the
        United States, call or text <a href="tel:988" className={link}>988</a>. Outside the United States, visit{" "}
        <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className={link}>Find a Helpline</a>. If there
        is immediate danger, contact local emergency services.
      </aside>
    );
  }
  // Live landing page (2026-12-18, provisional until safeguarding review): the brief line's exact wording and links, as
  // a quiet line with a gold rule instead of a filled panel, so a general page does not open on a warning. Crisis
  // searches still show the full notice, and the topics marked for support still show the brief panel.
  if (variant === "quiet") {
    return (
      <aside aria-label="Support" className="mt-6 border-l-4 border-feature-line py-1 pl-4 text-base leading-relaxed text-ink-soft">
        If you are thinking about suicide or self-harm, you are not alone. In the United States, call or text{" "}
        <a href="tel:988" className={link}>988</a>; elsewhere, find a helpline at{" "}
        <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className={link}>findahelpline.com</a>.
      </aside>
    );
  }
  if (variant === "brief") {
    return (
      <aside aria-label="Support" className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-4 leading-relaxed text-ink">
        If you are thinking about suicide or self-harm, you are not alone. In the United States, call or text{" "}
        <a href="tel:988" className={link}>988</a>; elsewhere, find a helpline at{" "}
        <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className={link}>findahelpline.com</a>.
      </aside>
    );
  }
  return (
    <section aria-labelledby="crisis-heading" className="mt-6 rounded-2xl border border-feature-line bg-feature px-5 py-5 leading-relaxed text-ink">
      <h2 id="crisis-heading" className="type-h3 text-ink">You are not alone</h2>
      <p className="mt-2">
        Your life has worth, and you are loved. If you are thinking about suicide or hurting yourself, or you or
        someone else is in danger or being abused, please reach out to someone now.
      </p>
      <ul className="mt-3 space-y-2">
        <li>
          <span className="font-medium">In the United States:</span> call or text{" "}
          <a href="tel:988" className={link}>988</a>, or chat at{" "}
          <a href="https://988lifeline.org/" target="_blank" rel="noopener noreferrer" className={link}>988lifeline.org</a>{" "}
          (the 988 Suicide &amp; Crisis Lifeline, free and available 24 hours a day, in English and Spanish). If you or anyone else,
          including a child, is in immediate danger, call <a href="tel:911" className={link}>911</a>.
        </li>
        <li>
          <span className="font-medium">Outside the United States:</span> call your local emergency number, or find a free
          helpline in your country at{" "}
          <a href="https://findahelpline.com/" target="_blank" rel="noopener noreferrer" className={link}>findahelpline.com</a>.
        </li>
        <li>
          <span className="font-medium">If a child is being abused:</span> contact the police or your local child protection
          service. Abuse by anyone serving the Church should also be reported to the diocese, but never instead of the police.
        </li>
      </ul>
      <p className="mt-3">
        Asking for help from a crisis line, doctor, or counselor is not a failure of faith. You can also talk with a
        priest or someone you trust.
      </p>
    </section>
  );
}
