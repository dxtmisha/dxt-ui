import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/TouchEventInclude - Touch & Mouse Gesture Handler`}),`
`,c.jsx(n.h1,{id:`toucheventinclude-class`,children:`TouchEventInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`TouchEventInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` handles touch and mouse drag gestures with directional swipe detection (`,c.jsx(n.code,{children:`±80px`}),` threshold), CSS custom property synchronization (`,c.jsx(n.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),`), async race safety, and clean timer disposal.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Touch & Mouse Event Maps`}),` — exposes ready-to-bind `,c.jsx(n.code,{children:`onTouch`}),` (`,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),`, `,c.jsx(n.code,{children:`onTouchcancel`}),`) and `,c.jsx(n.code,{children:`onMouse`}),` (`,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),`, `,c.jsx(n.code,{children:`onMouseup`}),`) handler objects with idle move guards.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Symmetrical Directional Detection`}),` — classifies horizontal (`,c.jsx(n.code,{children:`'left'`}),` / `,c.jsx(n.code,{children:`'right'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) and vertical (`,c.jsx(n.code,{children:`'top'`}),` / `,c.jsx(n.code,{children:`'bottom'`}),` / `,c.jsx(n.code,{children:`'none'`}),`) deltas symmetrically at `,c.jsx(n.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`HTML & SVG Target Resolution`}),` — resolves either an explicit `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),` or the closest `,c.jsx(n.code,{children:`[data-touch]`}),` ancestor from any `,c.jsx(n.code,{children:`Element`}),` (including `,c.jsx(n.code,{children:`<svg>`}),` / `,c.jsx(n.code,{children:`<path>`}),` icons), caching the active element so releases outside `,c.jsx(n.code,{children:`[data-touch]`}),` still reset cleanly.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Async Race Safety & Delayed Reset`}),` — supports synchronous and async `,c.jsx(n.code,{children:`move`}),` / `,c.jsx(n.code,{children:`end`}),` callbacks via `,c.jsx(n.code,{children:`executePromise`}),` with a monotonic gesture sequence counter that discards stale resolutions; delays CSS cleanup by `,c.jsx(n.code,{children:`400ms`}),` when `,c.jsx(n.code,{children:`end`}),` returns `,c.jsx(n.code,{children:`false`}),` after movement.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Explicit Cleanup (`,c.jsx(n.code,{children:`destroy()`}),`) & SSR Safety`]}),` — guards DOM checks with `,c.jsx(n.code,{children:`isDomRuntime()`}),` and provides `,c.jsx(n.code,{children:`destroy()`}),` to cancel pending timers and clear reactive state and CSS variables immediately.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes touch and mouse gesture handlers with optional lifecycle callbacks and target element reference.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Optional callback invoked on gesture start.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`move?: TouchEventCallback`}),` — Optional sync/async callback invoked on drag movement; returning `,c.jsx(n.code,{children:`false`}),` suppresses `,c.jsx(n.code,{children:`--sys-touch-move-x/y`}),` updates.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`end?: TouchEventCallback`}),` — Optional sync/async callback invoked on gesture end; returning `,c.jsx(n.code,{children:`false`}),` delays CSS variable cleanup by `,c.jsx(n.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Optional explicit target element reference (falls back to closest `,c.jsx(n.code,{children:`[data-touch]`}),` ancestor).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TouchEventInclude`}),` — Initialized gesture handler instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(n.h3,{id:`lifecycle--cleanup`,children:`Lifecycle & Cleanup`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Increments the gesture sequence counter, cancels any pending reset timer, clears reactive coordinates, and removes `,c.jsx(n.code,{children:`--sys-touch-*`}),` CSS properties from the active element.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`reactive-properties--handlers`,children:`Reactive Properties & Handlers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Active initial `,c.jsx(n.code,{children:`Touch`}),` point.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Latest `,c.jsx(n.code,{children:`Touch`}),` point during drag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Initial pointer coordinates `,c.jsx(n.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Latest pointer coordinates `,c.jsx(n.code,{children:`{ x, y }`}),` during drag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onTouch`}),` — Object containing `,c.jsx(n.code,{children:`onTouchstart`}),`, `,c.jsx(n.code,{children:`onTouchmove`}),`, `,c.jsx(n.code,{children:`onTouchend`}),`, and `,c.jsx(n.code,{children:`onTouchcancel`}),` handlers.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly onMouse`}),` — Object containing `,c.jsx(n.code,{children:`onMousedown`}),`, `,c.jsx(n.code,{children:`onMousemove`}),`, and `,c.jsx(n.code,{children:`onMouseup`}),` handlers.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeX`}),`: `,c.jsx(n.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TouchEventTypeY`}),`: `,c.jsx(n.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`x: number`}),` — Horizontal client coordinate or offset.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`y: number`}),` — Vertical client coordinate or offset.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:c.jsx(n.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ActionSheet`}),` instantiates `,c.jsx(n.code,{children:`TouchEventInclude`}),` lazily when `,c.jsx(n.code,{children:`touchClose`}),` is enabled and spreads `,c.jsx(n.code,{children:`onTouch`}),` onto the swipe handle while marking the container with `,c.jsx(n.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Bind `{ ...binds }` onto the swipe handle element inside a `[data-touch]` container\n"})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};