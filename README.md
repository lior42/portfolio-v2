# Astro Resume

A resume that is a portfolio page in the browser and an A4 document on paper, in English (`/`) and Hebrew (`/hebrew/`).

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm build    # static site in dist/
```

## Editing

All content lives in `src/pages/index.astro` and `src/pages/hebrew.astro`.

- `<Layout lang="en" | "he">` sets the language and direction for everything inside it. Optional `title` and `description` set the page metadata; browsers also suggest `title` as the PDF file name.
- `<Heading>` slots: `first_name`, `last_name`, `email`, `phone`, `website` (full URL) and `github` (account ID only). Any contact slot can be left out.
- `<Time start={...} />` without `end` shows "Present" / "היום".
- Every component inside `<Layout>` accepts `class`, merged over its defaults with `tailwind-merge`.

## Printing

Use the Print button or Ctrl/Cmd+P. Turn off "Headers and footers" in the print dialog if the browser adds a date and URL.

The Assistant font is bundled under the SIL Open Font License (`src/assets/fonts/OFL.txt`).
