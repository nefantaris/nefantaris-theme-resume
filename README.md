# nefantaris-theme-resume

A resume and portfolio theme for one person: the resume on `/`, writing under
`/blog`. Light and dark, prints to one or two clean pages, requires no
plugins. Colours, type, shape, width, and the Resume's own layout switches are
[settings](#settings) a site changes from `nefantaris.json` or the editor's
Design panel, every directive is a [block](#blocks) the editor can insert, and
the regions a designer restyles are named [parts](#parts) a site's
`custom.css` can target.

See [BRIEF.md](./BRIEF.md) for the mission.

## What is in here

A Nefantaris theme is a group of components and a manifest, not a React
project. There is no `package.json`, no bundler config, and no test suite —
[nefantaris-core](https://github.com/nefantaris/nefantaris-core) reads
`theme.json`, copies these files into a generated React project, and wires them
together.

| Path            | What it is                                                      |
| --------------- | --------------------------------------------------------------- |
| `theme.json`    | The manifest: layout, templates, blocks, modes, parts, settings |
| `theme.css`     | Design tokens, light and dark, font faces, print                |
| `Layout.tsx`    | Header, nav, mode switch, content column, footer                |
| `templates/`    | One component per template named in the manifest                |
| `directives/`   | Components the resume's block directives render as              |
| `components/`   | Shared pieces the templates and directives build from           |
| `classNames.ts` | Conditional class helper                                        |
| `fonts/`        | Open Sans, subset and self-hosted, with its licence             |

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

- a paragraph holding a single image is the portrait, shown or left out by
  the `portrait` setting;
- a `:::buttons` block is the call-to-action row. The template finds it by
  its block name, not by its component, so a child theme that shadows
  `directives/Buttons.tsx` keeps it in place;
- any other paragraph is a meta line, set small and muted under the lead.

From the first `## ` heading on, each heading opens a section that runs to the
next one. Every section gets an `id` from its heading text (`## Earlier work`
becomes `#earlier-work`), and on large screens a sticky index of those
sections sits in the left column beside the content, marking the section being
read with the same accent stroke that marks the current page in the header nav
(`showSectionIndex` turns it off). If the site has posts, a final "Recent
posts" section lists the three newest with a link to `/blog`
(`showRecentPosts` turns it off).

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

## Blocks

Every directive is declared in `theme.json` as a block object, so the editor
offers it by its label and description and inserts it as a `:::name` container
holding its placeholder. Each block's body is markdown, and none of them takes
attributes: the components read their whole shape from the markdown inside, so
there is no option form beyond the body. For the same reason no block declares
an attribute `example`, an image `alt` pair, or a leaf `text` field.

Each placeholder is a short, made-up resume entry written in the block's own
shape: a company that is a link and one that is not, a skills list followed by
a paragraph, cards with tags and links. The names are fictional and the links
go to `example.com`. They hold no images, because the editor inserts the
placeholder into a real site, where an image path from core's fixture would be
a missing file. `nef theme dev` previews every block with its placeholder at
`/directives/<name>`.

A block reads its `children` as the flat list core passes, one entry per
paragraph, list, or heading, and tells them apart by their tags. Another block
written inside one renders where it sits.

| Name         | Label      | Component                   | Renders                               |
| ------------ | ---------- | --------------------------- | ------------------------------------- |
| `buttons`    | Buttons    | `directives/Buttons.tsx`    | A list of links as a row of buttons   |
| `skills`     | Skills     | `directives/Skills.tsx`     | A list as a wrapping row of chips     |
| `experience` | Experience | `directives/Experience.tsx` | Roles with their company and dates    |
| `cards`      | Cards      | `directives/Cards.tsx`      | Entries as cards in a responsive grid |

Every directive is written against a convention, and content that breaks the
convention still renders as ordinary prose rather than failing.

### `buttons`

A single `- [label](url)` list. The first link is the filled primary button;
the rest sit on the surface colour with a hairline. External links — which
core renders with `target="_blank"` — get an ↗ marker, except `mailto:` links.
Usable on any page.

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
separated by hairlines. The `experienceDates` setting moves the dates to the
right of the role with the company under it, or keeps every entry stacked.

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

## Settings

A site sets any of these under `theme.settings` in `nefantaris.json`, or from
the editor's Design panel, and keeps the default for the rest. Every default
reproduces the theme's own look, on screen and in print. A colour takes one
hex for both modes or `{ "light", "dark" }`; a value the theme does not accept
is reported by `nef doctor` and the default is used.

| Setting            | Type    | Group           | Default               | Controls                                                                                                                  |
| ------------------ | ------- | --------------- | --------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `accentColor`      | colour  | Colours         | `#b8151e` / `#f9575a` | `--brand-primary`: links, the primary button, the section marker, focus rings                                             |
| `textColor`        | colour  | Colours         | `#1c1a17` / `#ecebe6` | `--brand-text`: body text and headings; muted text, hairlines, and hover shades mix from it                               |
| `backgroundColor`  | colour  | Colours         | `#f8f7f4` / `#131211` | `--brand-background`: the page; surfaces mix from it                                                                      |
| `font`             | select  | Typography      | `open-sans`           | `--font-sans`: the bundled Open Sans, or a system stack: `system`, `humanist`, `book-serif`, `old-style-serif`            |
| `headingWeight`    | select  | Typography      | `semibold`            | `--font-weight-heading`: `light` 300, `regular` 400, `medium` 500, `semibold` 600, `bold` 700                             |
| `corners`          | select  | Shape and width | `slightly-rounded`    | `--radius-md`: `square` 0, `slightly-rounded` 0.375rem, `rounded` 0.75rem                                                 |
| `pageWidth`        | select  | Shape and width | `wide`                | `--container-page`: `narrow` 64rem, `medium` 72rem, `wide` 80rem                                                          |
| `lineLength`       | select  | Shape and width | `medium`              | `--container-measure`: `short` 36rem, `medium` 42rem, `long` 48rem                                                        |
| `portrait`         | select  | Resume          | `everywhere`          | The home portrait: `everywhere`, `screen` (left off a printed copy), or `hidden`                                          |
| `showSectionIndex` | boolean | Resume          | `true`                | The sticky section index beside the resume on large screens                                                               |
| `experienceDates`  | select  | Resume          | `column`              | `experience` entries: `column` (company and dates on the left), `right` (dates beside the role), `below` (always stacked) |
| `showRecentPosts`  | boolean | Resume          | `true`                | The "Recent posts" section at the end of the resume                                                                       |

```json
"settings": {
    "accentColor": { "light": "#0f5f5c", "dark": "#5eead4" },
    "font": "book-serif",
    "corners": "square",
    "experienceDates": "right"
}
```

Core writes the colour and select settings into a stylesheet in its own
cascade layer, `nefantaris-settings`, loaded after `theme.css`. The theme keeps
every token a setting writes in `@theme` or `@layer base`, so the site's value
replaces it, while unlayered rules (the theme's print overrides and a site's
`custom.css`) still beat it. Because that layer writes the defaults too,
`theme.css` keeps the same literal values as every default, light and dark;
change both together, or `nef theme check` reports `settings/default-drift`.
No setting declares an `example`: each is a design lever whose default is the
theme's own look, so `nef theme dev` previews the defaults. Core also passes every value as `settings` to the
Layout, the templates, and each directive, which is how `experience` reads
`experienceDates`. Settings need a `@nefantaris/core` release after 0.4.5.

## Parts

Every region a site is likely to restyle carries a `data-part` attribute, and
the names are declared in `theme.json` so the editor's Style panel can offer
them. Target a part from the site's `custom.css` with `[data-part="name"]`. It
is the one selector this theme keeps stable: class names, element nesting, and
Tailwind utilities may change in any release, but renaming or removing a part,
or moving it to a different element, waits for a major version.

| Part               | Label                 | Marks                                                                                                                                   |
| ------------------ | --------------------- | --------------------------------------------------------------------------------------------------------------------------------------- |
| `site-header`      | Header                | The header across the top of every page                                                                                                 |
| `site-name`        | Site name             | The home link at the start of the header, and the masthead of a printed Resume                                                          |
| `nav`              | Navigation            | The header links                                                                                                                        |
| `subnav`           | Second navigation row | The band of links under the header on pages inside a nav item with `children`                                                           |
| `main`             | Main area             | `<main>`, between the header and the footer                                                                                             |
| `page-header`      | Page title            | The title and description of a `page`, and of the blog index                                                                            |
| `content`          | Page content          | The rendered markdown of a page, a post, and the blog index; on the Resume, each section's body and any list or other block in the hero |
| `hero`             | Introduction          | The Resume's hero: portrait, headline, lead, meta lines, and buttons                                                                    |
| `headline`         | Headline              | The Resume's `h1`, from the page title                                                                                                  |
| `portrait`         | Portrait photo        | The portrait's frame; the `img` sits inside it                                                                                          |
| `section-index`    | List of sections      | The sticky section index                                                                                                                |
| `resume-section`   | Resume section        | Each Resume section, title included, "Recent posts" too                                                                                 |
| `section-title`    | Section title         | The `h2` that opens each Resume section                                                                                                 |
| `experience`       | Experience            | An `experience` block                                                                                                                   |
| `experience-entry` | Job                   | One entry in it                                                                                                                         |
| `skills`           | Skills                | A `skills` block                                                                                                                        |
| `tag`              | Tag                   | One chip, in a `skills` block or in a card's tag row                                                                                    |
| `cards`            | Cards                 | A `cards` grid                                                                                                                          |
| `card`             | Card                  | One card                                                                                                                                |
| `buttons`          | Buttons               | A `buttons` row                                                                                                                         |
| `button`           | Button                | One link in that row; the first is the filled one                                                                                       |
| `post-list`        | Post list             | Posts on the blog index, one list per year, and in "Recent posts"                                                                       |
| `post-header`      | Post title            | A post's title and description                                                                                                          |
| `sidebar`          | Post side column      | The "All posts" link and the date beside a post, above it on small screens                                                              |
| `site-footer`      | Footer                | The footer                                                                                                                              |

`content` wraps only what the author wrote, so `[data-part="content"] a`
restyles every link in the text and none of the theme's own. On the Resume the
section titles are the theme's, drawn from the author's `## ` headings, so
they are `section-title` rather than part of `content`. Parts nest, so
`[data-part="card"] [data-part="tag"]` narrows the tags to the ones on cards.

```css
[data-part="tag"] {
    border-color: transparent;
    border-radius: 9999px;
    background-color: var(--brand-primary);
    color: var(--brand-on-primary);
}

[data-part="experience-entry"] {
    margin-block: 0.75rem;
    padding: 1.25rem;
    border-radius: var(--radius-md);
    background-color: var(--brand-surface);
}
```

`nef doctor` reports a `[data-part="…"]` selector naming a part this theme
does not declare, so a rule left behind by a theme update shows up.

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

Every color in the components is one of the tokens below. Three are set per
mode, by the colour settings, and the shades below them are mixed from those
three with `color-mix()`, so changing a base colour carries through to every
shade derived from it. The danger pair is fixed rather than mixed, so an error
stays red whatever the accent.

| Token                | Use                                    | Light                      | Dark                      |
| -------------------- | -------------------------------------- | -------------------------- | ------------------------- |
| `brand-primary`      | Links, the primary button, focus rings | `#b8151e`                  | `#f9575a`                 |
| `brand-text`         | Body text and headings                 | `#1c1a17`                  | `#ecebe6`                 |
| `brand-background`   | The page                               | `#f8f7f4`                  | `#131211`                 |
| `brand-primaryHover` | Hover state of the primary colour      | primary with 22% text      | primary with 22% text     |
| `brand-onPrimary`    | Text on a `brand-primary` background   | `#ffffff`                  | the background            |
| `brand-muted`        | Secondary text, dates, labels          | text at 68% on background  | text at 68% on background |
| `brand-surface`      | Cards, chips, code, secondary buttons  | background lifted to white | background with 5% text   |
| `brand-border`       | Hairlines                              | text at 14% on background  | text at 14% on background |
| `brand-danger`       | Errors, for plugin UI such as a form   | `#b42318`                  | `#fda29b`                 |
| `brand-onDanger`     | Text on a `brand-danger` background    | `#ffffff`                  | the background            |

These ten are the contract's semantic colours. `theme.css` exposes each as a
`--color-brand-*` token in `@theme inline`, so plugin UI such as a contact
form picks up the palette and follows the modes.

`brand-danger` meets WCAG AA as text on the default background and surface in
both looks (6.1:1 and 6.5:1 light, 9.6:1 and 8.9:1 dark), and so does
`brand-onDanger` on it (6.6:1 light, 9.6:1 dark). The default accent is a red
too, so plugin UI should not tell an error apart by colour alone.

The rest of the design is tokens too, each behind a setting:
`--font-sans` (Open Sans, bundled), `--font-weight-heading` (`600`, the site
name and every heading), `--radius-md` (`0.375rem`, every corner),
`--container-page` (`80rem`, the header, content, and footer width), and
`--container-measure` (`42rem`, the reading width of leads and body copy).

Change the palette with the colour settings. A site's `custom.css` can still
override any `--brand-*` property with a plain `:root` rule, and the token
names match nefantaris-theme-base, so a palette written for one works in the
other. Shadowing `theme.css` from a child theme also works, but it replaces
the whole file and stops inheriting theme updates.

## Print

`theme.css` carries an `@media print` block, and the dark tokens apply on
screen only, so the resume always prints as ink on white paper. The print
rule that sets the paper white is unlayered, so it beats the settings layer
and a custom `backgroundColor` stays on screen. On the home page the
site name becomes the masthead and the headline drops to a subtitle. The
header nav, mode switch, footer, section index, recent posts, and card covers
are hidden, and so is the portrait when `portrait` is `screen`; button rows
become one line of `Label address` text, with links to files under `/assets/`
left out; and experience entries and cards never break across a page.

## Commands

Everything runs through the `nef` CLI, from anywhere:

| Command                      | Purpose                                  |
| ---------------------------- | ---------------------------------------- |
| `nef theme dev <themeDir>`   | Preview against core's fixture corpus    |
| `nef theme check <themeDir>` | Manifest, types, lint, and format checks |

Both commands generate `.nefantaris/`, `tsconfig.json`, and a `node_modules`
symlink inside this repo. All three are gitignored; nothing else is written.

## License

MIT — see [LICENSE](./LICENSE). The bundled Open Sans is under the SIL Open
Font License 1.1 — see [fonts/OFL-OpenSans.txt](./fonts/OFL-OpenSans.txt).
