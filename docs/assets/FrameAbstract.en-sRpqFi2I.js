import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/FrameAbstract - Animation Frame & Lifecycle Management`}),`
`,c.jsx(t.h1,{id:`frameabstract-class`,children:`FrameAbstract Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`FrameAbstract`}),` class is an `,c.jsx(t.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to schedule, coalesce, and cancel `,c.jsx(t.code,{children:`requestAnimationFrame`}),` callbacks with automatic cleanup when a component unmounts.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Single-Frame Coalescing`}),` — automatically cancels any previously pending animation frame whenever `,c.jsx(t.code,{children:`startFrame()`}),` is invoked, ensuring only the latest callback executes on rapid events.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Unmount Cleanup`}),` — implements `,c.jsx(t.code,{children:`onUnmounted`}),` from `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` as a bound arrow property so pending frames are cancelled when the component unmounts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Re-Entrancy Safe`}),` — clears `,c.jsx(t.code,{children:`frameId`}),` immediately before executing the scheduled callback, allowing callbacks to recursively schedule the next frame without clobbering the new `,c.jsx(t.code,{children:`frameId`}),` or cancelling the already-fired frame.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-ID Boundary Safety`}),` — compares `,c.jsx(t.code,{children:`frameId !== undefined`}),`, handling numeric frame ID `,c.jsx(t.code,{children:`0`}),` accurately without falsy-check bugs.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(t.code,{children:`isDomRuntime()`}),` before calling `,c.jsx(t.code,{children:`requestAnimationFrame`}),` or `,c.jsx(t.code,{children:`cancelAnimationFrame`}),`, preventing browser global errors during server-side rendering.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`override readonly onUnmounted: () => void`}),` — Bound lifecycle callback invoked after component unmounting that cancels any pending animation frame via `,c.jsx(t.code,{children:`this.stopFrame()`}),`. Subclasses overriding `,c.jsx(t.code,{children:`onUnmounted`}),` must call `,c.jsx(t.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`frame-scheduling`,children:`Frame Scheduling`}),`
`,c.jsx(t.h4,{id:`startframe`,children:c.jsx(t.code,{children:`startFrame`})}),`
`,c.jsxs(t.p,{children:[`Schedules an animation frame callback after canceling any previously pending frame. No-ops safely during SSR when `,c.jsx(t.code,{children:`isDomRuntime()`}),` returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`callback: FrameRequestCallback`}),` — Function invoked on the next animation frame, receiving the `,c.jsx(t.code,{children:`DOMHighResTimeStamp`}),` time argument.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(t.h4,{id:`stopframe`,children:c.jsx(t.code,{children:`stopFrame`})}),`
`,c.jsxs(t.p,{children:[`Cancels any currently pending animation frame callback via `,c.jsx(t.code,{children:`cancelAnimationFrame`}),` (when `,c.jsx(t.code,{children:`isDomRuntime()`}),` is `,c.jsx(t.code,{children:`true`}),`) and resets `,c.jsx(t.code,{children:`frameId`}),` to `,c.jsx(t.code,{children:`undefined`}),`. Safe to call multiple times when no frame is pending.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(t.h2,{id:`architecture--subclassing`,children:`Architecture & Subclassing`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`FrameAbstract`}),` provides the protected `,c.jsx(t.code,{children:`frameId?: number`}),` field and pairs directly with `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` lifecycle orchestration:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Disposal`}),`: Subclasses that do not override `,c.jsx(t.code,{children:`onUnmounted`}),` (such as `,c.jsx(t.code,{children:`ControlAbstract`}),`) automatically inherit `,c.jsx(t.code,{children:`FrameAbstract.onUnmounted`}),`, which cancels pending frames upon component teardown.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Cleanup in Subclasses`}),`: Subclasses that override `,c.jsx(t.code,{children:`onUnmounted`}),` to clean up extra listeners or watchers (such as `,c.jsx(t.code,{children:`FieldSize`}),`) must invoke `,c.jsx(t.code,{children:`this.stopFrame()`}),` inside their `,c.jsx(t.code,{children:`onUnmounted`}),` handler.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Recursive Frame Loops`}),`: Because `,c.jsx(t.code,{children:`frameId`}),` is cleared before `,c.jsx(t.code,{children:`callback(time)`}),` runs, subclasses can safely call `,c.jsx(t.code,{children:`this.startFrame(...)`}),` inside the callback for multi-frame layout stabilization.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};