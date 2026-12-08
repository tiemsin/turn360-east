# Brinkley-EAST

**Brinkley-EAST** is an educational tools website for teachers and students. It is designed as an educational resource platform, not a gaming website.

## Automatic resource listing

The home page (`index.html`) reads the repository's root directory through the GitHub Contents API whenever a visitor opens the website. It automatically finds matching HTML files, classifies them by filename prefix, and displays the corresponding PNG icon when available.

Upload the HTML file and its matching PNG icon to the **root of the repository**. Commit the changes. GitHub Pages publishes the updated files, and the home page will discover them automatically the next time it loads (use **Refresh** to check immediately).

| Prefix | Subject | Example |
|---|---|---|
| `math_` | Mathematics | `math_fraction-lab.html` |
| `ela_` | English Language Arts | `ela_reading-practice.html` |
| `sci_` | Science | `sci_force-lab.html` |
| `his_` | History | `his_ancient-civilizations.html` |
| `tech_` | Technology Education | `tech_coding-basics.html` |
| `spo_` | Sports | `spo_basketball-basics.html` |

### Icon naming

The icon must have the same base filename as the HTML page, with `.png` as its extension.

Example:
- `math_fraction-lab.html`
- `math_fraction-lab.png`

The PNG is optional. If it is missing, the site displays a subject icon instead.

## GitHub repository configuration

Open `index.html` and find:

```js
const REPOSITORY = { owner: "tiemsin", name: "Brinkley-EAST", branch: "main" };
```

Change the owner, repository name or branch if your actual GitHub repository uses different values. The repository must be **public** so visitors' browsers can read its file list through GitHub's public API.

## Publish with GitHub Pages

1. Create a public GitHub repository named `Brinkley-EAST` (or change the settings above to match your repository).
2. Upload the contents of this folder to the repository root. Do not upload the enclosing folder as an extra directory.
3. In GitHub, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
5. Wait for GitHub Pages to publish the site. Open the published URL and confirm the resource cards load.

Each new commit to the Pages branch is published by GitHub Pages. The index does not need manual editing when new correctly prefixed HTML files or matching PNG icons are uploaded.

## Important notes

- Only root-level HTML files with one of the six prefixes are listed. Files inside subfolders are not scanned.
- Keep each resource page's own title and content descriptive and appropriate for classroom use.
- GitHub's public API has unauthenticated rate limits. If the list does not load, wait and try again; verify the repository name and that it is public.
- The website fetches the file list at page load. GitHub Pages deployment may take a short time after a commit before a newly uploaded page is available.
- Legacy files from the original website are retained in this starter package, but only the six new prefixes appear in the Brinkley-EAST resource library.
