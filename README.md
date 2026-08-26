# Alston Dsouza — Portfolio

Source for my personal portfolio site: background, skills, experience,
education, projects, and a contact form. Built with the Next.js App Router and
deployed on Vercel.

**Live:** https://alstondsouza.vercel.app

> **This is not a template.** The code, copy, design, photography, and résumé in
> this repository are mine and are published for reference only — so people can
> see how the site is built. It is not open source and it is not licensed for
> reuse. Please do not clone, fork, or redeploy it as your own portfolio. See
> [LICENSE](LICENSE).

## Stack

| Concern    | Choice                                          |
| ---------- | ----------------------------------------------- |
| Framework  | Next.js 15 (App Router), React 19               |
| Styling    | Tailwind CSS v4                                 |
| Animation  | Framer Motion (honors `prefers-reduced-motion`) |
| Icons      | react-feather                                   |
| Email      | EmailJS REST API, called server-side            |
| Spam       | reCAPTCHA v2, verified server-side              |
| Monitoring | Vercel Analytics + Speed Insights               |

## How it is put together

```
src/
  app/
    api/client-error/  # redacted client-error sink
    api/contact/       # captcha verification + email send
    layout.js          # metadata, JSON-LD, fonts, analytics
    page.js            # composes the one-page layout
    error.js           # route error boundary
    global-error.js    # root error boundary
    not-found.js       # 404
    robots.js          # generated robots.txt
    sitemap.js         # generated sitemap.xml
  components/          # one section per file
  lib/                 # siteUrl helper, client-error reporter
  styles/globals.css   # Tailwind entry + base styles
```

Each page section is a single component composed in `app/page.js`. Content lives
in plain arrays at the top of each section file rather than a CMS — the site is
small enough that the indirection would not pay for itself.

### Contact form

The browser never sees the EmailJS credentials. Submitting posts JSON to
`/api/contact`, which validates and length-caps the fields, verifies the
reCAPTCHA token against Google's `siteverify`, then calls the EmailJS REST API
with the private key as `accessToken`. Provider errors are logged server-side;
the visitor only ever sees generic copy.

Rate limiting is in-memory and therefore best-effort — serverless instances are
not shared, so it slows casual abuse rather than enforcing a global cap. Moving
it to a shared store (Upstash, Vercel KV) is the fix if that becomes necessary.

Configuration is read from environment variables; only `NEXT_PUBLIC_*` values
reach the browser. Real values live in the Vercel project settings and are not
in this repository.

### Accessibility

Skip link to main content, a nav that reflects the scrolled section via
`aria-current`, labelled form fields, an `aria-live` status region, visible
focus rings, and full `prefers-reduced-motion` support (animations and smooth
scrolling both collapse).

### Performance

The hero image is the LCP element, so it is downscaled and served at reduced
quality — it sits behind a 45% black overlay, which hides the artifacts. That
took the delivered payload from roughly 880KB to 460KB.

## CI

`.github/workflows/ci.yml` runs format check, lint, and build on every push and
pull request against `main`.

## Contact

Questions about the code or the work are welcome — reach me through the form on
the site or on [LinkedIn](https://www.linkedin.com/in/alstondsouza02).

---

© Alston Dsouza. All rights reserved.
