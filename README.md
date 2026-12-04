# Suresh Karunanithi & Co. — Chartered Accountants

A six-page static website for Suresh Karunanithi & Co., a Chartered Accountancy firm in Madurai, Tamil Nadu.

**Live website:** `https://YOUR-GITHUB-USERNAME.github.io/suresh-karunanithi-co/` *(replace after deployment)*

## Business overview
Suresh Karunanithi & Co. was established on 29 November 2021 and is headed by CA K. Suresh, B.Com., FCA (ICAI Membership No. 215050). The firm's profile is audit-oriented, with documented experience in internal audit, stock audit, concurrent bank audit and revenue audit across several industries.

## Project objectives
- Give the firm a clear digital identity.
- Provide an online alternative to its paper-based professional resume.
- Present qualifications, areas of audit experience and industry exposure.
- Make contact details easy to find on desktop, tablet and mobile.
- Keep the site simple enough to maintain and expand.

## Features
- Six pages: Home, About, Proprietor, Audit & Services, Industry Exposure, Contact
- Sticky navigation with active-page highlighting and an accessible mobile menu
- Responsive layout (Flexbox, Grid, media queries)
- Clickable telephone and email links, Google Maps embed with directions link
- Subtle reveal animations, back-to-top button, reduced-motion support
- Works without JavaScript
- Semantic HTML, keyboard focus styles, skip link, unique titles and meta descriptions

## Technologies
HTML5, CSS3, vanilla JavaScript. Fonts: Libre Baskerville and Inter (Google Fonts). Hosted on GitHub Pages. No frameworks, no build step, no paid services.

## Folder structure
```text
suresh-karunanithi-co/
├── index.html
├── about.html
├── proprietor.html
├── services.html
├── industries.html
├── contact.html
├── css/style.css
├── js/script.js
├── assets/
│   ├── images/
│   ├── icons/
│   └── logo/favicon.svg
├── README.md
└── .gitignore
```

## Run locally
1. Open the folder in Visual Studio Code.
2. Install the **Live Server** extension, right-click `index.html` and choose **Open with Live Server**.
3. Alternatively, double-click `index.html` to open it in a browser.

## Deploy to GitHub Pages
1. Push the project to a public GitHub repository named `suresh-karunanithi-co`.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then **Save**.
4. After a minute or two the site is live at the address shown on that page.

## Editing content
- Colours and fonts: the `:root` block at the top of `css/style.css`.
- Text: edit the relevant `.html` file. Each page repeats the header and footer, so change shared details (phone, address) in all six files.
- Comments marked `CONFIRM` show details the proprietor must approve before publication.

## Academic context
Individual final project for the Web Development course at the Indian Institute of Management Bangalore (IIMB). Student: [Your full name].

## Acknowledgements
- The proprietor, CA K. Suresh, gave permission to develop and showcase this website.
- AI assistance: Claude (Anthropic) was used to help generate and explain the code. The student reviewed, tested and is responsible for the submitted work. *(Adjust this wording to match IIMB's policy.)*

## Notes
Original resumes are not included in this repository because they contain signatures, stamps and client information. The site is informational only. Before wider public use, the proprietor should approve the content and confirm it follows current ICAI guidelines on websites and advertising.
