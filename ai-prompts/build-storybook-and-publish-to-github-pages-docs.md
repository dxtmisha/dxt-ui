---
name: build-storybook-and-publish-to-github-pages-docs
description: Build the project's Storybook and copy the static output to the root docs directory for GitHub Pages. Use when asked to build, publish, or update the Storybook documentation site.
---

# Task: Build Storybook and Publish It to `docs` for GitHub Pages

Build the project's Storybook and move the built static output to the `docs` folder in the project root.

## Execution Steps
Run these steps sequentially whenever you receive a request to build or update the documentation / Storybook site.

1. **Build Storybook**
   - Go to the `packages/storybook` directory and run the build command:
     ```bash
     npm run build-storybook
     ```
   - The compiled files are saved in `packages/storybook/storybook-static`.

2. **Clean the target folder**
   - Completely remove all files and folders inside the `docs` directory in the repository root:
     ```bash
     rm -rf docs && mkdir docs
     ```

3. **Copy the build output**
   - Copy all contents of `packages/storybook/storybook-static` to `docs` in the project root:
     ```bash
     cp -R packages/storybook/storybook-static/. docs/
     ```

4. **Create the `.nojekyll` file**
   - Create an empty `.nojekyll` file inside `docs`, so GitHub Pages does not ignore directories that start with an underscore:
     ```bash
     touch docs/.nojekyll
     ```

5. **Remove temporary files**
   - Delete the temporary build directory:
     ```bash
     rm -rf packages/storybook/storybook-static
     ```
