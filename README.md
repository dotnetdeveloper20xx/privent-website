# PRiVENT website

**PAM made easy. Abuse made hard.**

The website of PRiVENT, a team of IDIRA (CyberArk) specialists. It shows senior security and IT people what
the team does, how it works and who they would be working with.

![The picture shown when the home page is shared](public/share/home.png)

Built with Angular 22 (standalone components, signals, Signal Forms, zoneless), Angular Material and
Angular Aria for accessible controls, and Tailwind CSS 4 for layout. Every page is rendered to HTML at
build time, so it loads quickly, search engines can read it, and any static web host can serve it. Only
the forms need PHP on the host.

## Run it

You need Node.js 22.22.3 or a later 22 release, 24.15 or a later 24 release, or 26 and newer.

```bash
git clone https://github.com/dotnetdeveloper20xx/privent-website.git
cd privent-website
npm install
npm start               # http://localhost:4200, reloads as you edit
npm test                # unit tests
npm run lint
npm run build           # finished site in dist/privent-website/browser
npm run samples         # made-up profiles still to replace
npm run downloads       # the blank health check as a PDF, needs Google Chrome
npm run share-images    # pictures shown when a page is shared, needs Google Chrome
```

In VS Code, open the folder and run `npm install` once in the terminal, then `npm start`.

## What is on the site

| Page                               | What it does                                                         |
| ---------------------------------- | -------------------------------------------------------------------- |
| `/`                                | Certifications, services, common problems and what a client receives |
| `/services`                        | All services, with a page for each of seven                          |
| `/cyberark-for-banks`              | IDIRA (CyberArk) work in banking                                     |
| `/work`, `/how-we-work`, `/team`   | Our work, how a project runs, and the people                         |
| `/blog`                            | Articles by topic with search, and "Ask our experts"                 |
| `/cyberark-health-check-checklist` | A health check to fill in, then send, email or save as a PDF         |
| `/self-check`                      | A short check of your own setup                                      |
| `/assessment`                      | Book an assessment, one question at a time                           |
| `/video-call`                      | Request a video call and suggest times                               |
| `/about`                           | Who we are on one page, linked in the footer                         |
| `/privacy`                         | The privacy notice                                                   |

Every page also has a chat box that answers from the website's own content.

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
  that lead to it, a short answer, the detail under it, links and the questions to offer next. The chat box answers from this list,
  the version dates and the articles. It runs in the visitor's browser and sends nothing anywhere.
- **Bring back the page about our app.** It is off the website for now. Undo the commit "Take the page
  about our app off the website". The page is still in `src/app/pages/client-check`.
- **Change the look.** Edit `src/styles/theme.css`. Angular Material reads the same values.
  The blog has its own light background, under `body:has(.blog)` in the same file.

## Search engines and sharing

- Each service has its own page. Its name, title and description are in `service-pages.ts` and its text is
  in `service-details.ts`, both in `src/app/content`.
- An article names the services it leads to in `services`, which adds links in both directions.
- `src/app/core/structured-data.ts` describes the company, services, articles and team to search engines.
  Sample profiles are left out.
- The PDF in `public/downloads` is printed from the health check page. After changing `checklist.ts`,
  run `npm run build`, `npm run downloads` and build again.
- After adding a page or changing its heading, run `npm run build`, `npm run share-images` and build again.

## Forms

All forms and Subscribe go through `src/app/core/enquiry.ts` to `public/send.php`, which sends each one to
info@privent.co.uk as an email in the website's colours. "Reply" goes straight to the visitor. It needs a web
host with PHP and that mailbox, such as Hostinger, and no account or key. `npm start` has no PHP, so on your
own computer the forms offer the ready-made email.

The visitor gets a copy in the same design, except for Subscribe. Anyone can type somebody else's address, so a
copy leaves out answers with links, email addresses or phone numbers, and there are at most 6 a day to one address
and 40 in all. That keeps room under the daily limit of the web host for the emails to us. The page mentions the
copy only when it was sent. The count is in `privent-copies-today.json`, one folder above the website.

A video call request is only a request: nothing is booked. The email has a button for each time the visitor
suggested, and one to suggest another. Each opens a reply that is already written. Paste the meeting link into
it before you send it.

If sending fails, the visitor gets that same ready-made email. The site never says a request was sent when it
was not. New subscribers arrive as emails too: add them to your list yourself, and end every mailing with a
line that says how to stop.

## Before going live

1. `npm run samples` should list nobody, and the team should have approved their introductions.
2. Choose a web host with PHP (see Forms), send one test from each form, and have the draft privacy notice in
   `src/app/content/privacy.ts` checked.
3. Upload everything in `dist/privent-website/browser` to the web host, including the hidden file `.htaccess`.
   It sets the error page, permanent redirects from the previous website's addresses, and one address for
   each page: `/work` and not `/work/`, without `www`. It works on Apache and LiteSpeed, such as Hostinger.
4. Keep its list of old addresses the same as the one at the end of `src/app/app.routes.ts`. The old shop and
   class pages should return "not found".
5. Use the same domain for the website and the mailbox, and keep the domain's email (MX, SPF, DKIM, DMARC) records.
6. Verify the site in Google Search Console and Bing Webmaster Tools, and submit `/sitemap.xml`.
7. Have an engineer check `checklist.ts`, and read the new articles before they are published. The dates in
   `versions.ts` matched the vendor's end of life policy on 25 December 2026.

## Working on it

Start a branch from `main` and open a pull request. GitHub then runs lint, the unit tests and the build
(`.github/workflows/ci.yml`). Merging does not publish the site: nothing in this repository uploads it to a
web host. The coding rules are in `CLAUDE.md`.

## Licence

MIT, see `LICENSE`.
