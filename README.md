# Back Ops & Tech Solutions - Website

A one-page business website built with plain HTML, CSS and JavaScript.
No frameworks, no build step, no database, no paid services.

## What is in this folder

```
index.html            The whole page (all text lives here)
css/style.css         Colours, fonts, layout
js/main.js            Menu, smooth highlighting, enquiry form
assets/img/           Logo files, favicon, social-sharing image
assets/fonts/         Fonts (stored with the site, nothing loads from the internet)
```

## 1. Preview it on your computer

Double-click `index.html`. It opens in your browser and works as it will online.
(Chrome, Edge, Safari and Firefox all work.)

To see it on your phone while editing, upload it first (section 2) and open the link.

## 2. Publish it online (free)

### Option A - Netlify (easiest, no account setup tricks)
1. Go to https://app.netlify.com/drop and sign up for a free account.
2. Drag this whole folder (`back-ops-tech-solutions`) onto the page.
3. Netlify gives you a link such as `https://something.netlify.app`. The site is live.
4. Optional: in Site settings > Domain management you can rename it or connect your own domain.
5. To update later, drag the updated folder onto the same site's "Deploys" page.

### Option B - GitHub Pages
1. Create a free account at https://github.com and make a new public repository.
2. Upload all files in this folder (keep the folder structure).
3. Repository Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute your site is at `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`.

### Before you publish - make link previews work (WhatsApp, Facebook)
Open `index.html` and find the line with `property="og:image"`. Change
`assets/img/og-image.jpg` to the full web address once you know it, for example
`https://yourname.netlify.app/assets/img/og-image.jpg`.
You can also add `<meta property="og:url" content="https://yourname.netlify.app/">` next to it.
Without a full address the page works fine, but WhatsApp may not show the preview picture.

## 3. How to update content

Open `index.html` in any text editor (Notepad works; VS Code is nicer). Each section is labelled with a comment such as `<!-- 3. SERVICES -->`.

| To change | Where |
|---|---|
| Phone / WhatsApp number | Use your editor's Find and Replace on `923083693049` (the link form) and `+92 308 3693049` (the display form) in both `index.html` and `js/main.js`. Also update `+923083693049` in the small data block near the top of `index.html`. |
| Email address | Search for `askbackops@gmail.com` in `index.html` and `js/main.js`. |
| Service descriptions | In `index.html`, find the `<article class="service">` block and edit the text between the `<p>` tags. |
| Add or remove a service | Copy or delete a whole `<article class="service"> ... </article>` block. Also update the service list in the contact form (`<select id="f-service">`) and the strip under the hero. |
| Page title and Google description | The `<title>` and `<meta name="description">` lines at the top. |
| Colours | The `:root { ... }` block at the top of `css/style.css`. |
| Copyright year | Updates by itself. |

After editing, save the file, refresh the browser to check, then re-upload to your host.

## 4. The contact form (works without any paid service)

The form does not need a server. When a visitor fills it in and presses
**Send via WhatsApp**, WhatsApp opens with the enquiry already typed, addressed to +92 308 3693049.
**Send by Email** opens their email app with the message addressed to askbackops@gmail.com.
The visitor presses send themselves, and nothing is stored on the website.

Optional upgrade: if you later want enquiries delivered straight to your inbox without the visitor
opening WhatsApp or email, connect a free form service such as Netlify Forms or Formspree.
That needs a small change to the form tag and a free account; it is not required.

## 5. Notes

- The logo files in `assets/img/` were prepared from your original logo image
  (`logo-original.jpg` is the untouched original, kept for reference).
- Camera Surveillance Monitoring is described as remote monitoring and reporting only, as requested.
- Optional later: once you have a domain, add a `sitemap.xml` and register the site in Google Search Console.
