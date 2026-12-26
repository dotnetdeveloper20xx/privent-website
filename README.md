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
npm run downloads       # PDFs of the checklist and the sample report, needs Google Chrome
npm run share-images    # pictures shown when a page is shared, needs Google Chrome
```

## Where things are

| Folder                 | What it holds                                                   |
| ---------------------- | --------------------------------------------------------------- |
| `src/app/content`      | The words: services, clients, team, articles, chat answers      |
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
  Choose its drawing from `src/app/ui/doodle.ts`, or add a new one there.
- **Change what the chat box says.** Edit `src/app/content/chat.ts`. Each answer has a question, the words
  that lead to it, the text, links and the questions to offer next. The chat box answers from this list,
  the version dates and the articles. It runs in the visitor's browser and sends nothing anywhere.
- **Change the look.** Edit `src/styles/theme.css`. Angular Material reads the same values.
  The blog has its own light background, under `body:has(.blog)` in the same file.

## Search engines and sharing

- Each service has its own page. Its name, title and description are in `service-pages.ts` and its text is
  in `service-details.ts`, both in `src/app/content`.
- An article names the services it leads to in `services`, which adds links in both directions.
- `src/app/core/structured-data.ts` describes the company, services, articles and team to search engines.
  Sample profiles are left out.
- The PDFs in `public/downloads` are printed from their own pages. After changing `checklist.ts` or
  `sample-report.ts`, run `npm run build`, `npm run downloads` and build again.
- After adding a page or changing its heading, run `npm run build`, `npm run share-images` and build again.

## Forms

The assessment and newsletter forms POST JSON (`{ subject, fields }`) to `enquiryEndpoint` in
`src/environments/environment.ts`. While that is empty, or if sending fails, the visitor gets a
ready-made email to send instead. The site never says a request was sent when it was not.

## Before going live

1. `npm run samples` should list nobody, and the team should have approved their introductions.
2. Set `enquiryEndpoint`, and have the draft privacy notice in `src/app/content/privacy.ts` checked.
3. Upload `dist/privent-website/browser` to the web host, and use `/404/index.html` as its error page.

4. Set permanent (301) redirects on the web host for the previous website's addresses, listed at the end of
   `src/app/app.routes.ts`. Until then the pages redirect by themselves. The old shop and class pages
   should return "not found".
5. Serve `/work` and not `/work/`, and send `www.privent.co.uk` to `privent.co.uk`.
6. Verify the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
7. Have an engineer check `checklist.ts` and `sample-report.ts`, and read the new articles before they are published. The dates in `versions.ts` matched the vendor's end of life policy on 25 December 2026.
