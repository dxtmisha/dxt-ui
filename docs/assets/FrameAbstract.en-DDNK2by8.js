import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/FrameAbstract - Animation Frame & Lifecycle Management`}),`
`,c.jsx(n.h1,{id:`frameabstract-class`,children:`FrameAbstract Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`FrameAbstract`}),` class is an `,c.jsx(n.strong,{children:`Abstract Base Class`}),` extending `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to schedule, coalesce, and cancel `,c.jsx(n.code,{children:`requestAnimationFrame`}),` callbacks with automatic cleanup when a component unmounts.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Single-Frame Coalescing`}),` — automatically cancels any previously pending animation frame whenever `,c.jsx(n.code,{children:`startFrame()`}),` is invoked, ensuring only the latest callback executes on rapid events.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Unmount Cleanup`}),` — implements `,c.jsx(n.code,{children:`onUnmounted`}),` from `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` as a bound arrow property so pending frames are cancelled when the component unmounts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Re-Entrancy Safe`}),` — clears `,c.jsx(n.code,{children:`frameId`}),` immediately before executing the scheduled callback, allowing callbacks to recursively schedule the next frame without clobbering the new `,c.jsx(n.code,{children:`frameId`}),` or cancelling the already-fired frame.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-ID Boundary Safety`}),` — compares `,c.jsx(n.code,{children:`frameId !== undefined`}),`, handling numeric frame ID `,c.jsx(n.code,{children:`0`}),` accurately without falsy-check bugs.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(n.code,{children:`isDomRuntime()`}),` before calling `,c.jsx(n.code,{children:`requestAnimationFrame`}),` or `,c.jsx(n.code,{children:`cancelAnimationFrame`}),`, preventing browser global errors during server-side rendering.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`lifecycle`,children:`Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`override readonly onUnmounted: () => void`}),` — Bound lifecycle callback invoked after component unmounting that cancels any pending animation frame via `,c.jsx(n.code,{children:`this.stopFrame()`}),`. Subclasses overriding `,c.jsx(n.code,{children:`onUnmounted`}),` must call `,c.jsx(n.code,{children:`this.stopFrame()`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`frame-scheduling`,children:`Frame Scheduling`}),`
`,c.jsx(n.h4,{id:`startframe`,children:c.jsx(n.code,{children:`startFrame`})}),`
`,c.jsxs(n.p,{children:[`Schedules an animation frame callback after canceling any previously pending frame. No-ops safely during SSR when `,c.jsx(n.code,{children:`isDomRuntime()`}),` returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`callback: FrameRequestCallback`}),` — Function invoked on the next animation frame, receiving the `,c.jsx(n.code,{children:`DOMHighResTimeStamp`}),` time argument.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class ScrollTracker extends FrameAbstract {
  scheduleMeasure(onMeasure: (timestamp: number) => void): void {
    this.startFrame((time) => {
      onMeasure(time)
    })
  }
}
`})}),`
`,c.jsx(n.h4,{id:`stopframe`,children:c.jsx(n.code,{children:`stopFrame`})}),`
`,c.jsxs(n.p,{children:[`Cancels any currently pending animation frame callback via `,c.jsx(n.code,{children:`cancelAnimationFrame`}),` (when `,c.jsx(n.code,{children:`isDomRuntime()`}),` is `,c.jsx(n.code,{children:`true`}),`) and resets `,c.jsx(n.code,{children:`frameId`}),` to `,c.jsx(n.code,{children:`undefined`}),`. Safe to call multiple times when no frame is pending.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FrameAbstract } from '@dxtmisha/constructor'

export class FieldMeasurement extends FrameAbstract {
  override readonly onUnmounted = (): void => {
    this.stopFrame()
  }
}
`})}),`
`,c.jsx(n.h2,{id:`architecture--subclassing`,children:`Architecture & Subclassing`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`FrameAbstract`}),` provides the protected `,c.jsx(n.code,{children:`frameId?: number`}),` field and pairs directly with `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` lifecycle orchestration:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Disposal`}),`: Subclasses that do not override `,c.jsx(n.code,{children:`onUnmounted`}),` (such as `,c.jsx(n.code,{children:`ControlAbstract`}),`) automatically inherit `,c.jsx(n.code,{children:`FrameAbstract.onUnmounted`}),`, which cancels pending frames upon component teardown.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Cleanup in Subclasses`}),`: Subclasses that override `,c.jsx(n.code,{children:`onUnmounted`}),` to clean up extra listeners or watchers (such as `,c.jsx(n.code,{children:`FieldSize`}),`) must invoke `,c.jsx(n.code,{children:`this.stopFrame()`}),` inside their `,c.jsx(n.code,{children:`onUnmounted`}),` handler.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Recursive Frame Loops`}),`: Because `,c.jsx(n.code,{children:`frameId`}),` is cleared before `,c.jsx(n.code,{children:`callback(time)`}),` runs, subclasses can safely call `,c.jsx(n.code,{children:`this.startFrame(...)`}),` inside the callback for multi-frame layout stabilization.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};