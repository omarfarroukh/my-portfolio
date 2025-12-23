---
description: How to deploy the application to GitHub Pages
---

To deploy your Retro Portfolio to GitHub Pages, follow these steps:

1. **Install the deployment tool**:
   Run the following command to install the Angular GitHub Pages deployer:

   ```bash
   npm install -g angular-cli-ghpages
   ```

2. **Build the project**:
   Replace `your-username` and `your-repo-name` with your actual GitHub details:

   ```bash
   ng build --base-href "https://your-username.github.io/your-repo-name/"
   ```

3. **Deploy to GitHub Pages**:
   Run this command to push the build to the `gh-pages` branch:

   ```bash
   npx angular-cli-ghpages --dir=dist/retro-portfolio/browser
   ```

4. **Configure GitHub Repo Settings**:
   - Go to your repository on GitHub.
   - Click on **Settings** -> **Pages**.
   - Under **Build and deployment**, ensure the **Source** is set to "Deploy from a branch" and the **Branch** is set to `gh-pages` / `/(root)`.

> [!NOTE]
> Since this project uses custom textures in the `public` folder, the build process will automatically include them. However, ensure that the `base-href` matches your repository name exactly so paths like `/assets/...` or `/wall texture.jfif` resolve correctly.

> [!TIP]
> If you are using a custom domain, you don't need the `--base-href` flag as much, but it's still good practice.
