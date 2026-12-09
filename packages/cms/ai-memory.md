# AI Package Memory: @dxtmisha/cms

## UI Components & Outlet
- All UI components in `@dxtmisha/cms` MUST be used exclusively through `src/components/CmsComponentOutlet.vue` (resolved by name from `ComponentStorage` / `src/media/components/cmsComponentList.ts`). Direct usage of UI library components (such as `@dxtmisha/d1`) inside CMS views/components is forbidden; register them in `src/media/components/` instead.
