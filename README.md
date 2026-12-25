# PRiVENT website

The website of PRiVENT, a team of Idira (CyberArk) specialists.

Built with Angular 22 (standalone components, signals, Signal Forms, zoneless), Angular Material and
Angular Aria for accessible controls, and Tailwind CSS 4 for layout. Every page is rendered to HTML at
build time, so it loads quickly, search engines can read it, and any static web host can serve it.

## Run it

You need Node.js 22.22.3 or newer.

```bash
npm install
npm start               # http://localhost:4200, reloads as you edit
npm test                # unit tests
npm run lint
npm run build           # finished site in dist/privent-website/browser
npm run samples         # made-up profiles still to replace
```

## Where things are

| Folder                 | What it holds                                                   |
| ---------------------- | --------------------------------------------------------------- |
| `src/app/content`      | The words: services, clients, team, articles, questions         |
| `src/app/pages`        | One folder per page                                             |
| `src/app/ui`           | Shared pieces such as cards, headings and line drawings         |
| `src/app/layout`       | Header, menu and footer                                         |
| `src/app/core`         | Company details, page titles and search tags, sending enquiries |
| `src/styles/theme.css` | Every colour, font size and corner radius                       |

## Common changes

- **Replace a sample profile.** Team members with `sample: true` in `src/app/content/team.ts` are made up
  and carry a "Sample profile" label. Put in the real person and delete that line.
- **Add an article.** Copy a file in `src/app/content/articles`, then add its summary to `ARTICLES` and
  its import to `BODIES` in `index.ts` in the same folder. Its page and sitemap entry follow from that.
- **Change the look.** Edit `src/styles/theme.css`. Angular Material reads the same values.

## Forms

The assessment and newsletter forms POST JSON (`{ subject, fields }`) to `enquiryEndpoint` in
`src/environments/environment.ts`. While that is empty, or if sending fails, the visitor gets a
ready-made email to send instead. The site never says a request was sent when it was not.

## Before going live

1. `npm run samples` should list nobody, and the team should have approved their introductions.
2. Set `enquiryEndpoint`, and have the draft privacy notice in `src/app/content/privacy.ts` checked.
3. Upload `dist/privent-website/browser` to the web host, and use `/404/index.html` as its error page.

Addresses from the previous website, such as `/customers` and `/contact-us`, redirect to the new pages.
