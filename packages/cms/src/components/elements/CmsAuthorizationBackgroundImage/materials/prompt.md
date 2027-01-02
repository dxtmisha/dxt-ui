# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component

`CmsAuthorizationBackgroundImage` is the decorative background of the authorization page. It takes the image from `useCmsAuthorizationBackground` (`GlobalServer`), renders it through the `image-cover` outlet, fills the nearest positioned parent behind its content and tints it according to the time of day. It renders nothing when the image is empty.
