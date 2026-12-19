import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FocusDirectionActive - Active Descendant State Manager`}),`
`,c.jsx(n.h1,{id:`focusdirectionactive-class`,children:`FocusDirectionActive Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FocusDirectionActive`}),` class is a `,c.jsx(n.strong,{children:`State Utility Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` to manage the currently active child element, its active CSS class, cache validation, and the reactive `,c.jsx(n.code,{children:`aria-activedescendant`}),` identifier inside a directional focus container.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Encapsulated Active State`}),` — isolates `,c.jsx(n.code,{children:`current`}),` DOM element caching and reactive `,c.jsx(n.code,{children:`activeId`}),` synchronization from directional geometry and keyboard event logic.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`WAI-ARIA Integration`}),` — exposes `,c.jsx(n.code,{children:`aria`}),` via `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant`}),`, returning `,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` when an active element ID is present or `,c.jsx(n.code,{children:`{}`}),` otherwise.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Cache Invalidation`}),` — detects detached (`,c.jsx(n.code,{children:`!isConnected`}),`) or moved (`,c.jsx(n.code,{children:`!container?.contains(...)`}),`) DOM elements in `,c.jsx(n.code,{children:`get()`}),` and resets stale state automatically.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Container Input`}),` — accepts a Vue `,c.jsx(n.code,{children:`Ref`}),`, raw `,c.jsx(n.code,{children:`HTMLElement`}),`, getter function, or getter returning a `,c.jsx(n.code,{children:`Ref`}),` via `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` and `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Classless Mode`}),` — guards empty `,c.jsx(n.code,{children:`activeClass`}),` and `,c.jsx(n.code,{children:`selector`}),` strings to avoid invalid `,c.jsx(n.code,{children:`DOMException`}),` queries when managing `,c.jsx(n.code,{children:`aria-activedescendant`}),` without CSS classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — avoids browser globals on initialization and gracefully no-ops when the container resolves to `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the active descendant state manager for a directional focus container.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Reference, raw element, or getter returning the parent container element (or `,c.jsx(n.code,{children:`Ref`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selector: string = '.sys-focusDirection__item'`}),` — CSS selector matching focusable child items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeSelector: string = '.sys-focusDirection__item--active'`}),` — CSS selector for prioritizing the default active item on initial focus.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClass: string = 'sys-focusDirection__item--active'`}),` — CSS class name applied to the currently active child element.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`FocusDirectionActive<E>`}),` — Initialized active state manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { FocusDirectionActive } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const active = new FocusDirectionActive(
  container,
  '.menu__item',
  '.menu__item--selected',
  'menu__item--focus'
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get aria(): AriaList`}),` — Returns `,c.jsx(n.code,{children:`AriaStaticInclude.activedescendant(this.activeId.value)`}),` (`,c.jsx(n.code,{children:`{ 'aria-activedescendant': id }`}),` when defined, or `,c.jsx(n.code,{children:`{}`}),` otherwise).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string | undefined`}),` — Returns the reactive ID string of the currently active element, or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`state--selection-management`,children:`State & Selection Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if a valid active child element is currently resolved by `,c.jsx(n.code,{children:`get()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLElement | undefined`}),` — Validates cached state against the container DOM and returns the current active element, falling back to querying `,c.jsx(n.code,{children:".${activeClass}"}),` if uncached.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getElement(): E | undefined`}),` — Resolves and returns the parent container element from the configured `,c.jsx(n.code,{children:`Ref`}),`, raw element, or getter function.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(targetElement: HTMLElement): this`}),` — Clears existing active classes, applies `,c.jsx(n.code,{children:`activeClass`}),` to `,c.jsx(n.code,{children:`targetElement`}),`, updates `,c.jsx(n.code,{children:`current`}),`, and synchronizes `,c.jsx(n.code,{children:`id`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears cached `,c.jsx(n.code,{children:`current`}),` reference and `,c.jsx(n.code,{children:`id`}),` without mutating DOM classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`clear(): this`}),` — Calls `,c.jsx(n.code,{children:`reset()`}),` and removes `,c.jsx(n.code,{children:`activeClass`}),` from all elements inside the container.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDefault(): this`}),` — Initializes the default element matching `,c.jsx(n.code,{children:`activeSelector`}),` (or falls back to `,c.jsx(n.code,{children:`selector`}),`) when no active element is currently set.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FocusDirectionActive`}),` is instantiated inside `,c.jsx(n.code,{children:`FocusDirectionInclude`}),` and exposed via `,c.jsx(n.code,{children:`getActive()`}),`, driving `,c.jsx(n.code,{children:`aria-activedescendant`}),` in the container's `,c.jsx(n.code,{children:`binds`}),` getter:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FocusDirectionInclude } from '@dxtmisha/constructor'

const focusDirection = new FocusDirectionInclude(
  () => containerRef.value,
  '.item',
  '.item--selected',
  'item--focus',
  true
)

// Access active state manager directly:
focusDirection.getActive().id
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};