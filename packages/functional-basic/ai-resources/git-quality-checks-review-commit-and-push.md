---
name: git-quality-checks-review-commit-and-push
description: Pre-push quality gate and commit workflow with ai-git.md rules, ESLint fix, TypeScript check, unit tests, build, and rule review, then a Conventional Commits commit and push if clean. Use when asked to commit and push or run pre-push checks (lint, types, tests, build, review). Not for a plain review.
---

# Task: Strict Code Review, ESLint Fix, TypeScript Verification, Unit Tests, Project Build, and Git Commit/Push

Your task is to apply ESLint auto-fixes to all modified files and verify that no warnings or errors remain if ESLint is installed, check all TypeScript errors in each affected package or project if TypeScript is installed, run existing unit tests in affected packages or projects, build each affected package or project to ensure there are no compilation or TypeScript errors, and review all changes and affected code against all applicable project rules before committing. If any lint warnings/errors, TypeScript errors, unit test failures, build failures, or violations of project rules are detected, you must report them to the developer in detail and HALT the process. If no issues were found, proceed immediately with generating a Conventional Commits message, staging, committing, and pushing to the remote repository.

### Execution Steps:

1. **Change Discovery & Context Gathering**:
   - Inspect all changes using `git status` and `git diff`.
   - Identify all modified, added, or deleted files, as well as adjacent files and dependent code directly or indirectly affected by the changes (call sites, exported interfaces, re-exports, contracts).
   - Determine which packages (`packages/<pkg>`) or root project contain the modified files.
   - **Read `ai-git.md` (MANDATORY BEFORE PROCEEDING)**: Check for `ai-git.md` in the repository root (`./ai-git.md`) and in the root of every affected package (`packages/<pkg>/ai-git.md`). Read every existing `ai-git.md` file completely and strictly apply all of its pre-push instructions, checks, and constraints in the following steps. If any requirement in `ai-git.md` is not met, halt the commit/push process and report the gap to the developer.

2. **Automated Code Verification (MANDATORY BEFORE COMMIT)**:
   - Verify each affected package or project using its existing tools and workspace configuration. Perform the following checks in order, skipping only those for which the required tools or tests are not available. Do not install or download missing tools or create new tests as part of this workflow.
   - **ESLint Auto-Fix & Lint Verification**:
     - If ESLint is installed and available, run auto-fix on all modified and added files:
       ```bash
       npx eslint --fix <file-paths>
       ```
     - Re-check the lint status of those files. If ESLint is not installed, skip this check.
   - **TypeScript Verification**:
     - If TypeScript is installed and available, run the existing project type-checking script if one exists. If no script exists, use the installed checker (`vue-tsc` for Vue projects, `tsc` for other TypeScript projects) with the appropriate project configuration and `--noEmit`.
     - Check all files covered by the affected packages' or projects' TypeScript configurations, including unchanged files and dependent code. If TypeScript is not installed, skip this check.
   - **Unit Test Verification**:
     - If unit tests are configured, run all existing unit tests for the affected packages or projects using their configured test command in non-interactive, single-run mode, including tests of unchanged and dependent code.
     - If no unit tests are configured, skip this check.
   - **Verification Gate & Halt on Failures (STRICT PROCESS HALT)**:
     - If any check reports warnings or errors, any unit test fails, or a required check cannot complete successfully:
       1. **HALT THE PROCESS IMMEDIATELY**. Do NOT proceed to subsequent checks, build, code review, staging, committing, or pushing (`git add`, `git commit`, `git push` are strictly forbidden).
       2. Present a detailed report to the developer, including the affected packages, file paths, line numbers, ESLint rule names, TypeScript diagnostic codes, failing test names, error messages, and relevant stack traces, as applicable.
       3. Stop and wait for the developer's instructions.
     - Proceed to build verification only when all applicable checks pass with 0 warnings, 0 errors, and 0 test failures.

3. **Package / Project Build Verification (MANDATORY BEFORE COMMIT)**:
   - Identify every package (`packages/<pkg>`) and/or root project where files were modified or added.
   - Run the build command for each affected package/project to verify that compilation, bundling, and typechecking (`vue-tsc` / TypeScript) succeed with zero errors:
     ```bash
     npm --prefix <package-dir> run build
     # or for workspace packages:
     npm run build --workspace=<workspace-name>
     # or for root changes:
     npm run build
     ```
   - **Build Gate & Halt on Errors (STRICT PROCESS HALT)**:
     - If the build fails or outputs **ANY compilation, bundling, or typechecking errors**:
       1. **HALT THE PROCESS IMMEDIATELY**. Do NOT proceed to code review, staging, committing, or pushing (`git add`, `git commit`, `git push` are strictly forbidden).
       2. Present a detailed report of the build failure to the developer (affected package name/path, error output, failing files and line numbers).
       3. Stop and wait for the developer's instructions.
     - Only when the build of all affected packages succeeds cleanly with 0 errors, proceed to the code review.

4. **Strict Code Review (MANDATORY AUDIT BEFORE COMMIT)**:
   - Study all applicable project and package rules in `AGENTS.md`, `ai-prompt.md`, local `ai-git.md`, `ai-developer.md`, and `ai-memory.md` files, and the relevant rule documents referenced by them.
   - Review all changes and affected code against every applicable project rule. The project's rules are the source of truth for the review criteria.
   - **Review Gate & Halt on Rule Violations (STRICT PROCESS HALT)**:
     - **If ANY violations of the applicable project rules are discovered**:
       1. **HALT THE PROCESS IMMEDIATELY**. Do NOT proceed to staging, committing, or pushing (`git add`, `git commit`, `git push` are strictly forbidden at this stage).
       2. Present a detailed, structured report of all detected violations to the developer (file paths, line numbers, applicable project rules, descriptions of the violations, and recommended fixes).
       3. Stop and wait for the developer's instructions.
       4. Proceed to steps 5 and 6 **STRICTLY AND ONLY IF** the developer explicitly tells you to proceed (or after the issues are resolved according to their instructions).
     - **If NO project rule violations are found** (all checks pass cleanly):
       - Immediately proceed to step 5 (Commit Message Generation) and step 6 (Staging, Committing, and Pushing) without waiting for extra confirmation. Output the generated commit message and push status in the final response.

5. **Commit Message Generation**:
   - Inspect the current branch name using `git branch --show-current` and detect any recognizable task, ticket, or issue identifier (e.g., `DXT-123`, `task/123`, `issue/456`) or explicitly named task. Extract the identifier or task name from the branch using the project's branch naming conventions.
   - Compose a commit title and detailed description adhering to the **Conventional Commits** standard (`feat`, `fix`, `docs`, `refactor`, `style`, `chore`, etc.):
     - `<type>(<scope>): <short summary in imperative mood>`
     - If a task reference is present in the branch name, prepend it to the commit title: `[<task-reference>] <type>(<scope>): <short summary in imperative mood>`.
     - For example, for branch `feature/DXT-123-update-button`, use `[DXT-123] fix(button): update button behavior`.
     - If the branch name contains no recognizable task reference, use the standard commit title without a task prefix. Never invent a task reference.
     - Detailed bullet points explaining the motivation and essence of changes.
   - Choose the language of both the commit title and description in the following order of priority:
     1. Use the language requested by the developer or, if no language is explicitly requested, the language used by the developer in the current conversation.
     2. If the developer's language cannot be determined, inspect recent Git commit messages and use the established commit language in the repository.
     3. If no language can be determined from either source, use English.
     - Preserve the Conventional Commits type and any task reference exactly as required, regardless of the selected language.
   - Output the proposed commit message (Title and Description) clearly in the response.

6. **Staging, Committing, and Pushing**:
   - Stage all verified changes:
     ```bash
     git add .
     ```
   - Commit with the prepared message:
     ```bash
     git commit -m "<prepared commit title>" -m "<detailed list of changes>"
     ```
   - Push to the remote repository:
     ```bash
     git push
     ```
