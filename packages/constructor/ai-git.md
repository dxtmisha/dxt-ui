# AI Git Pre-Push Audit (`@dxtmisha/constructor`)

Package-specific checks to run before committing or pushing changes in `packages/constructor` (in addition to `@dxtmisha/functional-basic:git-quality-checks-review-commit-and-push.md`).

For every modified or added constructor in `src/constructors/<Component>/`:

1. **Accessibility (`AriaStaticInclude`)**: Verify ARIA attributes and widget states are built with `AriaStaticInclude` (`src/classes/AriaStaticInclude.ts`) rather than raw ARIA object literals.
2. **Texts (`TextInclude`)**: Verify all user-visible and ARIA texts are resolved through `TextInclude` (`src/classes/TextInclude.ts`).
3. **Microdata (`SchemaStaticInclude`)**: Verify `schema.org` microdata attributes are built with `SchemaStaticInclude` (`src/classes/SchemaStaticInclude.ts`) where structured data applies.
4. **Styles in `packages/constructor` and `packages/d1`**: Verify all styles in `src/constructors/<Component>/` (`style.scss`, `properties.json`) and in the corresponding `packages/d1/src/components/Ui/<Component>/` (`properties.json`, `styleToken.scss`) follow the project's styling, token, palette, and layer-separation rules.
