# Portfolio

Personal developer portfolio website showcasing software engineering projects and technical work, built with vanilla HTML, CSS, and JS.

Live site: https://vishal-muralidharan.github.io

## Run and Edit Locally

Edit `index.html`, `styles.css`, or `script.js` directly.

To run locally:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000` in your browser.

## Feature Flags

Sections, contact details and the fade in can be switched on or off without editing code.

- **Change a flag:** open `/admin/` on the live site and sign in with a GitHub token. Make 1 in the [token settings](https://github.com/settings/personal-access-tokens/new), only for this repository, with Contents set to "Read and write". The token is not stored, so a reload signs you out. Each change is a commit on `main`, so pull before you edit the site locally.
- **Add a flag:** add 1 entry to `feature-flags.js`. Mark the parts it hides with `data-flag="yourKey"`, or check it with `FeatureFlags.isEnabled('yourKey')`. The admin page lists it by itself.
- **Defaults:** when a flag was never saved, the default in that file counts.
- **Hidden is not secret:** a part that is off stays in the files of the site, and this repository is public.

Run the tests with Node.js 20 or higher:

```bash
node --test tests/*.test.mjs
```

## Deployment

The site deploys automatically to GitHub Pages on every push to the `main` branch.

## License

Distributed under the MIT License.
