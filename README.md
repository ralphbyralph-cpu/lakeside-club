# lakeside-club

The new site for the Lakeside Club HOA in Lakeside, Montana, replacing the WordPress site at lakesideclub.net. Plain HTML and CSS with no packages to install.

## Making a change

1. Edit `content.mjs`. It holds the board roster, meetings, bulletin board notices, documents, payment link, and office details.
2. Run `node build.mjs`. It writes the finished site into `public/`.
3. Commit and push.

Meetings move to "Past meetings" and notices drop off after 30 days when the site is next built.

- `build.mjs`: page text and layout
- `src/`: styles and script
- `public/files/`: the club's PDFs
- `vercel.json`: written by the build. Sends old WordPress addresses to the new pages.

`node build.mjs <folder>` writes a preview copy with relative links.

## Before launch

- Set `LIVE = true` in `build.mjs` and rebuild. Until then, search engines are told to stay out.
- Test the redirects on the real host.
- Move the password-protected Members content.
- Fill in the board roster.

The three original homepage concepts are on the `concepts` branch.
