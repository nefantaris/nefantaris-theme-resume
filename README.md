# nefantaris-theme-resume

A resume and portfolio theme for one person: the resume on `/`, writing under
`/blog`. Light and dark, prints to one or two clean pages, requires no
plugins.

See [BRIEF.md](./BRIEF.md) for the mission.

## What is in here

A Nefantaris theme is a group of components and a manifest, not a React
project. There is no `package.json`, no bundler config, and no test suite —
[nefantaris-core](https://github.com/nefantaris/nefantaris-core) reads
`theme.json`, copies these files into a generated React project, and wires them
together.

| Path            | What it is                                           |
| --------------- | ---------------------------------------------------- |
| `theme.json`    | The manifest: layout, templates, directives, modes   |
| `theme.css`     | Design tokens, light and dark, font faces, print     |
| `Layout.tsx`    | Header, nav, mode switch, content column, footer     |
| `templates/`    | One component per template named in the manifest     |
| `directives/`   | Components the resume's block directives render as   |
| `components/`   | Shared pieces the templates and directives build from |
| `classNames.ts` | Conditional class helper                             |
| `fonts/`        | Open Sans, subset and self-hosted                    |

## Templates

| Name        | Component                         | Renders                     |
| ----------- | --------------------------------- | --------------------------- |
| `page`      | `templates/PageTemplate.tsx`      | A generic content page      |
| `notFound`  | `templates/NotFoundTemplate.tsx`  | The 404 page                |
| `home`      | `templates/HomeTemplate.tsx`      | The resume                  |
| `post`      | `templates/PostTemplate.tsx`      | A single blog post          |
| `blogIndex` | `templates/BlogIndexTemplate.tsx` | The year-grouped blog index |

### The home page

`home` renders `content/pages/index.md`. The frontmatter `title` is the
headline and `description` is the lead, so on the home page they are the hero
copy rather than a label — the browser tab shows the site name there anyway.

Everything in the body before the first `## ` heading belongs to the hero:

- a paragraph holding a single image is the portrait;
- a `:::buttons` block is the call-to-action row;
- any other paragraph is a meta line, set small and muted under the lead.

From the first `## ` heading on, each heading opens a section that runs to the
next one. Every section gets an `id` from its heading text (`## Earlier work`
becomes `#earlier-work`), and on large screens a sticky index of those
sections sits in the left column beside the content. If the site has posts, a
final "Recent posts" section lists the three newest with a link to `/blog`.

A minimal resume page:

```md
---
title: Founding engineer. Building secure software.
description: A passionate software developer building web applications with a strong focus on security.
---

![Adam Sturge](/assets/images/0069.webp)

Founding Engineer · Security & Infrastructure · Palo Alto, CA

:::buttons
- [Resume (PDF)](/assets/resume.pdf)
- [GitHub](https://github.com/adamjsturge)
- [LinkedIn](https://www.linkedin.com/in/adamsturge/)
:::

## About

I am a founding engineer at [Strawberry.me](https://strawberry.me) in Palo
Alto, CA.
```

## Directives

| Name         | Component                   | Renders                                         |
| ------------ | --------------------------- | ----------------------------------------------- |
| `buttons`    | `directives/Buttons.tsx`    | A list of links as a row of buttons             |
| `skills`     | `directives/Skills.tsx`     | A list as a wrapping row of chips               |
| `experience` | `directives/Experience.tsx` | Roles with company and dates in a left column   |
| `cards`      | `directives/Cards.tsx`      | Entries as cards in a responsive grid           |

Every directive is written against a convention, and content that breaks the
convention still renders as ordinary prose rather than failing.

### `buttons`

A single `- [label](url)` list. The first link is the filled primary button;
the rest are outlined. External links — which core renders with
`target="_blank"` — get an ↗ marker, except `mailto:` links. Usable on any
page.

```md
:::buttons
- [Resume (PDF)](/assets/resume.pdf)
- [GitHub](https://github.com/adamjsturge)
- [LinkedIn](https://www.linkedin.com/in/adamsturge/)
- [Twitter](https://twitter.com/adamjsturge)
:::
```

### `skills`

A `- item` list becomes a wrapping row of chips.

```md
:::skills
- PHP
- NodeJS
- React
- Laravel
- Golang
- Docker
- Rust
- TypeScript
- Kubernetes
:::
```

### `experience`

Entries start at each `### ` heading, which is the role. The paragraph after
it is the meta block: the company (optionally a link), a hard line break
(`\` at the end of the line), then the date range. A list holds the bullets.
On `sm` and up the company and dates sit in a fixed-width left column with the
role and bullets to the right; on small screens the entry stacks. Entries are
separated by hairlines.

```md
:::experience
### Founding Engineer · Engineer #2
[Strawberry.me](https://strawberry.me)\
Aug 2024 — present

- Second engineer hired — building the product from the ground up in Palo Alto.
- Shipping features end-to-end across the stack while shaping engineering practices and architecture.

### Senior Application Security Engineer
[BetterHelp](https://betterhelp.com)\
Jul 2023 — Aug 2024

- Lead the Application Security project — coming up with ideas, coding, and code reviewing.
- Code review pull requests before production to ensure the code is secure.
:::
```

### `cards`

Entries start at each `### ` heading and render as cards in a grid: one
column on small screens, two on `sm`, three on `lg` when there are three or
more. Inside an entry:

- a paragraph holding a single image is the cover, full-bleed at the top;
- the heading is the title;
- a paragraph made only of `` `code` `` spans is a row of small tag chips;
- any other paragraph is body text;
- a list whose items are all links is the card footer, with the same ↗ rule
  as `buttons`; any other list renders as bullets in the body.

```md
:::cards
### XSSHunter Express
![XSSHunter Express alert in Slack](/assets/images/projects/xsshunter-alert.webp)

My fork of XSSHunter Express that adds Discord and Slack notifications.

`NodeJS` `Express` `JavaScript`

- [Code](https://github.com/adamjsturge/xsshunter-express)
- [Article](https://adamjsturge.medium.com/xss-hunter-slack-alerts-c2c778a1da3f)

### Bugcrowd Webhook Manager
![Server racks](/assets/images/projects/bugcrowd-webhook-manager.webp)

An easy way to split up webhook requests from Bugcrowd into different Slack channels.

`Rust` `Docker`

- [Code](https://github.com/adamjsturge/bugcrowd-webhook-manager)
:::
```

Cards without an image or tags work too:

```md
:::cards
### Soccer
Adult League Striker

- Currently playing striker in an adult league.
- Played on the same team for multiple seasons.
:::
```

## Blog

`blogIndex` groups posts by year, newest first; `post` shows the date, title,
description, body, and a link back to `/blog`. Dates are formatted from the
`YYYY-MM-DD` prefix of the post's `date` with a static month table, so the
server and the browser always agree and no plugin is needed. Every date is a
`<time dateTime>` element.

## Modes

The theme ships two modes, `light` and `dark`. A site follows the visitor's
system setting by default and shows a switch in the header; the choice is
remembered per visitor. Core applies the mode to `<html data-mode>` before
first paint, so there is no flash and nothing for a page to do.

A site sets the default or turns a mode off in `nefantaris.json`:

```json
"modes": { "default": "dark", "exclude": ["light"] }
```

With one mode left the switch disappears.

Every color in the components is one of the tokens below.

| Token                | Use                                    | Light     | Dark      |
| -------------------- | -------------------------------------- | --------- | --------- |
| `brand-primary`      | Links, the primary button, focus rings | `#b8151e` | `#ff4d5a` |
| `brand-primaryHover` | Hover state of the above               | `#8f1017` | `#ff6b76` |
| `brand-onPrimary`    | Text on a `brand-primary` background   | `#ffffff` | `#16060a` |
| `brand-text`         | Body text and headings                 | `#16181d` | `#ececea` |
| `brand-muted`        | Secondary text, dates, labels          | `#5c626e` | `#9a9fa8` |
| `brand-background`   | The page                               | `#f6f7f9` | `#0f1115` |
| `brand-surface`      | Cards, chips, code, hover fills        | `#ffffff` | `#171a20` |
| `brand-border`       | Hairlines                              | `#dcdfe3` | `#2a2f38` |

A child theme changes the palette by shadowing `theme.css` and redefining the
`--brand-*` custom properties on `:root` and `:root[data-mode="dark"]`. The
token names match nefantaris-theme-base, so a palette written for one works
in the other.

## Print

`theme.css` carries an `@media print` block: the header nav, mode switch,
footer, section index, and button rows are hidden; the light tokens are
forced in both modes; cards lose their background; and experience entries and
cards never break across a page.

## Commands

Everything runs through the `nef` CLI, from anywhere:

| Command                      | Purpose                                  |
| ---------------------------- | ---------------------------------------- |
| `nef theme dev <themeDir>`   | Preview against core's fixture corpus    |
| `nef theme check <themeDir>` | Manifest, types, lint, and format checks |

Both commands generate `.nefantaris/`, `tsconfig.json`, and a `node_modules`
symlink inside this repo. All three are gitignored; nothing else is written.

## License

MIT — see [LICENSE](./LICENSE).
