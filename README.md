# Duin-VPM

VRChat packages by Duinrahaic, served at **https://vpm.duinrahaic.app**.

## Add to VCC

Click **Add to VCC** on https://vpm.duinrahaic.app, or in the VCC go to **Settings → Packages → Add Repository** and paste:

```
https://vpm.duinrahaic.app/index.json
```

## Packages

| Package | Name |
| --- | --- |
| Tag Editor | `app.duinrahaic.tag-editor` |

## Releasing a package

1. Bump `version` in `Packages/<package>/package.json` and push to `main`.
2. Set the `PACKAGE_NAME` repository variable to that package (currently `app.duinrahaic.tag-editor`).
3. Run the **Build Release** workflow. It tags `<version>`, attaches the `.zip` and `.unitypackage`, then **Build Repo Listing** republishes `index.json` and the landing page.

## Adding a package

- **In this repo:** create `Packages/app.duinrahaic.<name>/` (open the project in Unity so `.meta` files are generated and committed). Anything matching `app.duinrahaic.*` is tracked.
- **From another repo:** add `"Owner/Repo"` to `githubRepos` in [`source.json`](source.json). Every release in that repo with a package `.zip` is picked up on the next listing build.

## Layout

| Path | Purpose |
| --- | --- |
| `Packages/` | Unity project packages; `app.duinrahaic.*` are published |
| `source.json` | Listing metadata and the repos whose releases are listed |
| `Website/` | Landing page template rendered by the listing build |
| `.github/workflows/release.yml` | Build Release: zip + unitypackage + GitHub release |
| `.github/workflows/build-listing.yml` | Build Repo Listing: `index.json` + site to GitHub Pages |

Built on [vrchat-community/template-package](https://github.com/vrchat-community/template-package).
