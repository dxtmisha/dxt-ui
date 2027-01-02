import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/TouchEventInclude - Touch & Mouse Gesture Handler`}),`
`,c.jsx(t.h1,{id:`toucheventinclude-class`,children:`TouchEventInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`TouchEventInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` handles touch and mouse drag gestures with directional swipe detection (`,c.jsx(t.code,{children:`±80px`}),` threshold), CSS custom property synchronization (`,c.jsx(t.code,{children:`--sys-touch-start-x/y`}),`, `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),`), async race safety, and clean timer disposal.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Touch & Mouse Event Maps`}),` — exposes ready-to-bind `,c.jsx(t.code,{children:`onTouch`}),` (`,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),`, `,c.jsx(t.code,{children:`onTouchcancel`}),`) and `,c.jsx(t.code,{children:`onMouse`}),` (`,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),`, `,c.jsx(t.code,{children:`onMouseup`}),`) handler objects with idle move guards.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Symmetrical Directional Detection`}),` — classifies horizontal (`,c.jsx(t.code,{children:`'left'`}),` / `,c.jsx(t.code,{children:`'right'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) and vertical (`,c.jsx(t.code,{children:`'top'`}),` / `,c.jsx(t.code,{children:`'bottom'`}),` / `,c.jsx(t.code,{children:`'none'`}),`) deltas symmetrically at `,c.jsx(t.code,{children:`±80px`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`HTML & SVG Target Resolution`}),` — resolves either an explicit `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),` or the closest `,c.jsx(t.code,{children:`[data-touch]`}),` ancestor from any `,c.jsx(t.code,{children:`Element`}),` (including `,c.jsx(t.code,{children:`<svg>`}),` / `,c.jsx(t.code,{children:`<path>`}),` icons), caching the active element so releases outside `,c.jsx(t.code,{children:`[data-touch]`}),` still reset cleanly.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Async Race Safety & Delayed Reset`}),` — supports synchronous and async `,c.jsx(t.code,{children:`move`}),` / `,c.jsx(t.code,{children:`end`}),` callbacks via `,c.jsx(t.code,{children:`executePromise`}),` with a monotonic gesture sequence counter that discards stale resolutions; delays CSS cleanup by `,c.jsx(t.code,{children:`400ms`}),` when `,c.jsx(t.code,{children:`end`}),` returns `,c.jsx(t.code,{children:`false`}),` after movement.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Explicit Cleanup (`,c.jsx(t.code,{children:`destroy()`}),`) & SSR Safety`]}),` — guards DOM checks with `,c.jsx(t.code,{children:`isDomRuntime()`}),` and provides `,c.jsx(t.code,{children:`destroy()`}),` to cancel pending timers and clear reactive state and CSS variables immediately.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes touch and mouse gesture handlers with optional lifecycle callbacks and target element reference.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`start?: (mouse: TouchEventClient, touche?: Touch) => void`}),` — Optional callback invoked on gesture start.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`move?: TouchEventCallback`}),` — Optional sync/async callback invoked on drag movement; returning `,c.jsx(t.code,{children:`false`}),` suppresses `,c.jsx(t.code,{children:`--sys-touch-move-x/y`}),` updates.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`end?: TouchEventCallback`}),` — Optional sync/async callback invoked on gesture end; returning `,c.jsx(t.code,{children:`false`}),` delays CSS variable cleanup by `,c.jsx(t.code,{children:`400ms`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: Ref<HTMLElement | undefined>`}),` — Optional explicit target element reference (falls back to closest `,c.jsx(t.code,{children:`[data-touch]`}),` ancestor).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TouchEventInclude`}),` — Initialized gesture handler instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TouchEventInclude } from '@dxtmisha/constructor'

const touchEvent = new TouchEventInclude(
  undefined,
  (_typeX, _typeY, _clientX, clientY) => clientY >= 0,
  (_typeX, typeY) => typeY !== 'bottom'
)
`})}),`
`,c.jsx(t.h3,{id:`lifecycle--cleanup`,children:`Lifecycle & Cleanup`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Increments the gesture sequence counter, cancels any pending reset timer, clears reactive coordinates, and removes `,c.jsx(t.code,{children:`--sys-touch-*`}),` CSS properties from the active element.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`reactive-properties--handlers`,children:`Reactive Properties & Handlers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly touche: Ref<Touch | undefined>`}),` — Active initial `,c.jsx(t.code,{children:`Touch`}),` point.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly toucheMove: Ref<Touch | undefined>`}),` — Latest `,c.jsx(t.code,{children:`Touch`}),` point during drag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouse: Ref<TouchEventClient | undefined>`}),` — Initial pointer coordinates `,c.jsx(t.code,{children:`{ x, y }`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly mouseMove: Ref<TouchEventClient | undefined>`}),` — Latest pointer coordinates `,c.jsx(t.code,{children:`{ x, y }`}),` during drag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onTouch`}),` — Object containing `,c.jsx(t.code,{children:`onTouchstart`}),`, `,c.jsx(t.code,{children:`onTouchmove`}),`, `,c.jsx(t.code,{children:`onTouchend`}),`, and `,c.jsx(t.code,{children:`onTouchcancel`}),` handlers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly onMouse`}),` — Object containing `,c.jsx(t.code,{children:`onMousedown`}),`, `,c.jsx(t.code,{children:`onMousemove`}),`, and `,c.jsx(t.code,{children:`onMouseup`}),` handlers.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`toucheventtypex--toucheventtypey`,children:`TouchEventTypeX / TouchEventTypeY`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeX`}),`: `,c.jsx(t.code,{children:`'left' | 'right' | 'none'`})]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TouchEventTypeY`}),`: `,c.jsx(t.code,{children:`'top' | 'bottom' | 'none'`})]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventclient`,children:`TouchEventClient`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`x: number`}),` — Horizontal client coordinate or offset.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`y: number`}),` — Vertical client coordinate or offset.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toucheventcallback`,children:`TouchEventCallback`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:c.jsx(t.code,{children:`(typeX: TouchEventTypeX, typeY: TouchEventTypeY, clientX: number, clientY: number, mouse?: TouchEventClient, mouseMove?: TouchEventClient, touche?: Touch, toucheMove?: Touch) => Promise<boolean> | boolean`})}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ActionSheet`}),` instantiates `,c.jsx(t.code,{children:`TouchEventInclude`}),` lazily when `,c.jsx(t.code,{children:`touchClose`}),` is enabled and spreads `,c.jsx(t.code,{children:`onTouch`}),` onto the swipe handle while marking the container with `,c.jsx(t.code,{children:`data-touch="touch"`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:"const binds = touchEvent.onTouch\n// Bind `{ ...binds }` onto the swipe handle element inside a `[data-touch]` container\n"})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};