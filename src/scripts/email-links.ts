// src/scripts/email-links.ts - Assembles mailto links on interaction
// Keeps raw mailto: out of the static HTML while preserving normal link behavior.

function buildMailto(el: HTMLElement): string | null {
  const user = el.getAttribute('data-email-user');
  const domain = el.getAttribute('data-email-domain');
  if (!user || !domain) return null;
  return `mailto:${user}@${domain}`;
}

function prepareLink(el: HTMLElement): void {
  if (el.getAttribute('href') && el.getAttribute('href') !== '#') return;
  const mailto = buildMailto(el);
  if (mailto) el.setAttribute('href', mailto);
}

export function initEmailLinks(): void {
  if (typeof window === 'undefined' || (window as any).__email_links_initialized) return;
  (window as any).__email_links_initialized = true;

  document.addEventListener('pointerdown', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-email-link]');
    if (link) prepareLink(link);
  }, { capture: true, passive: true });

  document.addEventListener('focusin', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-email-link]');
    if (link) prepareLink(link);
  });

  document.addEventListener('click', (event) => {
    const link = (event.target as Element | null)?.closest<HTMLElement>('[data-email-link]');
    if (!link) return;
    const mailto = buildMailto(link);
    if (!mailto) return;
    event.preventDefault();
    window.location.href = mailto;
  });
}
