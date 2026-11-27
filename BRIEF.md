# nefantaris-theme-resume

## Mission

A resume and portfolio theme for one person. The resume lives on `/`, built
from a single markdown page whose sections are the sections of the resume;
writing lives under `/blog`. It should read as a person's own site, print to
one or two clean pages, and hold up in light and dark.

## Scope

- Pages: home (the resume), blog index, post, generic content page, 404
- Directives the resume page is written with: `buttons`, `skills`,
  `experience`, `cards`
- Light and dark modes on the shared `brand-*` tokens
- Theme settings for colours, type, corners, widths, and the Resume's own
  layout switches, and a block schema for every directive, so someone who
  never opens the code can restyle the site and insert blocks from the editor
- Print styles for the resume page
- No plugins required

## Non-goals

- Multiple people, teams, or a company blog
- Commerce, comments, contact forms, or anything dynamic
- A second visual variant beyond light and dark

## References

Shares its design language with
[nefantaris-theme-base](https://github.com/nefantaris/nefantaris-theme-base):
hairline borders, `brand-*` tokens, Open Sans, `max-w-7xl` chrome, no shadows.
