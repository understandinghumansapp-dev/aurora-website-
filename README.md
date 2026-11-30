# Aurora OS Website (`aurora-website`)

Public marketing & showcase site for **Aurora OS** (`52` Specialist AAs), **ClearPlus™** (`7` stackable `Clear*` accessibility modes led by **Clara `🌈`**), **ClearSay AAC**, and **Understanding Humans™** (`uh-site/`).

## Structure & Rulebook (`<= 400L` per code file)

- `index.html`, `about.html`, `aurora-pitch-deck.html`, `clearplus.html`, `clearsay.html`, `understanding-humans.html` + modular CSS/JS (`<= 400L` per file).
- `uh-site/` — Understanding Humans™ web showcase pages & static assets.
- Single canonical branch: `main`.

## Accessibility Charter (§0-CHARTER Compliance)

- **WCAG 2.2 AA Baseline:** Every screen, page, dialog, and control meets WCAG 2.2 AA (contrast >= 4.5:1 body / >= 3:1 UI & focus indicators, visible `:focus-visible`, focus never obscured, modal focus trap with `Escape` restore, and responsive reflow down to `320px` / `400%` zoom).
- **Minimum Hit Targets:** Every interactive control meets `>= 44x44px` CSS (`>= 48x48dp` native touch targets) with no clipping or overlapping siblings.
- **Plain Language & Clear Communication:** Use clear everyday wording (Grade 7–8 readability, concise sentences, concrete examples) with consistent ClearPlus / ClearSay support and zero unexplained jargon or shaming.
- **Native Screen-Reader & Assistive Tech Compatibility:** Ship real semantic HTML / ARIA / `Semantics` labels, live regions (`aria-live`), and keyboard navigation tested with real assistive tech (Windows Narrator, NVDA, JAWS, VoiceOver, TalkBack) and real rendered browser checks — never fake DOM-only checks.
