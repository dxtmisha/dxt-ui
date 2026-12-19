### Project Coding & Public Language Standards (`dxt-ui`)

Mandatory naming conventions, canonical export rules, and English-only requirements for public artifacts in `dxt-ui`.

---

#### 1. Naming

- **No Abbreviations**: Never use abbreviations in variable, parameter, property, or function names (`el`, `val`, `temp`, etc. are forbidden). Always use full, descriptive names.

---

#### 2. No Aliases

- **Single Canonical Name**: Creating aliases, duplicate exports, or alternative alias variables, functions, or types (e.g., `useFile = useMediaFile`, `inputFileList = fileList`) is strictly forbidden.
- **Zero Duplicates**: Always define, export, and use strictly one canonical name without duplicates.

---

#### 3. Public Artifacts & Language

- **English Only**: Everything intended for public visibility MUST be written strictly in English.
- **Scope**: Includes Git commits (titles and descriptions), `CHANGELOG.md`, `LICENSE`, `README.md`, `llms.txt`, and any other public-facing documentation or release artifacts.
