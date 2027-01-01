import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionActive - Active Descendant State Manager`}),`
`,c.jsx(t.h1,{id:`focusdirectionactive-class`,children:`FocusDirectionActive Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FocusDirectionActive`}),` class is a `,c.jsx(t.strong,{children:`State Utility Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` to manage the currently active child element, its active CSS class, cache validation, and the reactive `,c.jsx(t.code,{children:`aria-activedescendant`}),` identifier inside a directional focus container.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Encapsulated Active State`}),` — isolates `,c.jsx(t.code,{children:`current`}),` DOM element caching and reactive `,c.jsx(t.code,{children:`activeId`}),` synchronization from directional geometry and keyboard event logic.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`WAI-ARIA Integration`}),` — exposes `,c.jsx(t.code,{children:`aria`}),` via `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant`}),`, returning `,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` when an active element ID is present or `,c.jsx(t.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Cache Invalidation`}),` — detects detached (`,c.jsx(t.code,{children:`!isConnected`}),`) or moved (`,c.jsx(t.code,{children:`!container?.contains(...)`}),`) DOM elements in `,c.jsx(t.code,{children:`get()`}),` and resets stale state automatically.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Container Input`}),` — accepts a Vue `,c.jsx(t.code,{children:`Ref`}),`, raw `,c.jsx(t.code,{children:`HTMLElement`}),`, getter function, or getter returning a `,c.jsx(t.code,{children:`Ref`}),` via `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` and `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Classless Mode`}),` — guards empty `,c.jsx(t.code,{children:`activeClass`}),` and `,c.jsx(t.code,{children:`selector`}),` strings to avoid invalid `,c.jsx(t.code,{children:`DOMException`}),` queries when managing `,c.jsx(t.code,{children:`aria-activedescendant`}),` without CSS classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — avoids browser globals on initialization and gracefully no-ops when the container resolves to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the active descendant state manager for a directional focus container.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Reference, raw element, or getter returning the parent container element (or `,c.jsx(t.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector matching focusable child items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS selector for prioritizing the default active item on initial focus.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — CSS class name applied to the currently active child element.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`FocusDirectionActive<E>`}),` — Initialized active state manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get aria(): AriaList`}),` — Returns `,c.jsx(t.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(t.code,{children:`{ 'aria-activedescendant': id }`}),` when defined, or `,c.jsx(t.code,{children:`{}`}),` otherwise).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string | undefined`}),` — Returns the reactive ID string of the currently active element, or `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`state--selection-management`,children:`State & Selection Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if a valid active child element is currently resolved by `,c.jsx(t.code,{children:`get()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Validates cached state against the container DOM and returns the current active element, falling back to querying `,c.jsx(t.code,{children:".${activeClass}"}),` if uncached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getElement(): E | undefined`}),` — Resolves and returns the parent container element from the configured `,c.jsx(t.code,{children:`Ref`}),`, raw element, or getter function.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(targetElement: HTMLElement): this`}),` — Clears existing active classes, applies `,c.jsx(t.code,{children:`activeClass`}),` to `,c.jsx(t.code,{children:`targetElement`}),`, updates `,c.jsx(t.code,{children:`current`}),`, and synchronizes `,c.jsx(t.code,{children:`id`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears cached `,c.jsx(t.code,{children:`current`}),` reference and `,c.jsx(t.code,{children:`id`}),` without mutating DOM classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`clear(): this`}),` — Calls `,c.jsx(t.code,{children:`reset()`}),` and removes `,c.jsx(t.code,{children:`activeClass`}),` from all elements inside the container.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDefault(): this`}),` — Initializes the default element matching `,c.jsx(t.code,{children:`activeSelector`}),` (or falls back to `,c.jsx(t.code,{children:`selector`}),`) when no active element is currently set.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FocusDirectionActive`}),` is instantiated inside `,c.jsx(t.code,{children:`FocusDirectionInclude`}),` and exposed via `,c.jsx(t.code,{children:`getActive()`}),`, driving `,c.jsx(t.code,{children:`aria-activedescendant`}),` in the container's `,c.jsx(t.code,{children:`binds`}),` getter:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Access active state manager directly:
focusDirection.getActive().id
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};