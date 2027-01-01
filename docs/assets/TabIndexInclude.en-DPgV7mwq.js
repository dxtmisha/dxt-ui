import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/TabIndexInclude - Focus Trap & Tab Index Management`}),`
`,c.jsx(t.h1,{id:`tabindexinclude-class`,children:`TabIndexInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`TabIndexInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` to manage accessible keyboard focus trapping (`,c.jsx(t.code,{children:`Tab`}),` / `,c.jsx(t.code,{children:`Shift+Tab`}),`), initial focus placement, and safe focus restoration for overlays such as `,c.jsx(t.code,{children:`Window`}),` and `,c.jsx(t.code,{children:`MotionTransform`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Accessible Focus Trap & IME Safety`}),` — wraps `,c.jsx(t.code,{children:`Tab`}),` and `,c.jsx(t.code,{children:`Shift+Tab`}),` cyclically between the first and last visible focusable elements inside a container while ignoring `,c.jsx(t.code,{children:`event.isComposing`}),` IME sessions and inactive states.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Shadow DOM-Aware Focus Restoration`}),` — captures `,c.jsx(t.code,{children:`document.activeElement`}),` (including open `,c.jsx(t.code,{children:`ShadowRoot`}),` active elements) via `,c.jsx(t.code,{children:`updateOldElement()`}),` and restores focus asynchronously via `,c.jsx(t.code,{children:`requestAnimationFrame`}),` only when focus is lost to `,c.jsx(t.code,{children:`document.body`}),` or a detached node.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Container Fallback Focus`}),` — when a container has no focusable children, temporarily applies `,c.jsx(t.code,{children:`tabindex="-1"`}),`, focuses the container, and guarantees restoration of the original `,c.jsx(t.code,{children:`tabindex`}),` attribute on the next frame, `,c.jsx(t.code,{children:`reset()`}),`, `,c.jsx(t.code,{children:`destroy()`}),`, or container switch.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Container Binding`]}),` — accepts Vue `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, getter callbacks, or direct `,c.jsx(t.code,{children:`HTMLElement`}),` instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism & Automatic Teardown`}),` — guards all browser DOM calls with `,c.jsx(t.code,{children:`isDomRuntime()`}),` and disposes listeners, pending animation frames, and temporary attributes automatically on `,c.jsx(t.code,{children:`onUnmounted()`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the focus trap manager with a target container reference and optional activation gates.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Target container element (`,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, getter callback, or direct `,c.jsx(t.code,{children:`HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`active?: () => boolean`}),` — Callback controlling whether focus management is active (default `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeOpen?: () => boolean`}),` — Callback controlling whether focus is moved into the container on open (default `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`activeClose?: () => boolean`}),` — Callback controlling whether focus is restored to `,c.jsx(t.code,{children:`oldElement`}),` on close (default `,c.jsx(t.code,{children:`() => true`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`TabIndexInclude<E>`}),` — Initialized focus manager instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { TabIndexInclude } from '@dxtmisha/constructor'

const containerElement = ref<HTMLElement>()
const tabIndex = new TabIndexInclude(
  containerElement,
  () => true,
  () => true,
  () => true
)
`})}),`
`,c.jsx(t.h3,{id:`focus-control`,children:`Focus Control`}),`
`,c.jsx(t.h4,{id:`goto`,children:c.jsx(t.code,{children:`goTo`})}),`
`,c.jsxs(t.p,{children:[`Cancels any pending focus reset frame, moves focus to the first focusable descendant (or temporarily focuses the container itself), and starts the `,c.jsx(t.code,{children:`keydown`}),` trap listener on `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.updateOldElement()
tabIndex.goTo()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Cancels pending frames, restores any temporary container `,c.jsx(t.code,{children:`tabindex`}),`, stops the `,c.jsx(t.code,{children:`keydown`}),` trap listener, and schedules focus restoration to `,c.jsx(t.code,{children:`oldElement`}),` via `,c.jsx(t.code,{children:`requestAnimationFrame`}),` when `,c.jsx(t.code,{children:`active()`}),` and `,c.jsx(t.code,{children:`activeClose()`}),` are enabled.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.reset()
`})}),`
`,c.jsx(t.h4,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Activates or deactivates focus management by delegating to `,c.jsx(t.code,{children:`goTo()`}),` when `,c.jsx(t.code,{children:`status`}),` is `,c.jsx(t.code,{children:`true`}),` or `,c.jsx(t.code,{children:`reset()`}),` when `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`status: boolean`}),` — Target activation state.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`tabIndex.toggle(isOpen.value)
`})}),`
`,c.jsx(t.h3,{id:`element-queries--lifecycle`,children:`Element Queries & Lifecycle`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`updateOldElement(): void`}),` — Captures the currently focused element (including active elements inside an open `,c.jsx(t.code,{children:`ShadowRoot`}),`) for later restoration. If nothing is focused and the fifth constructor argument `,c.jsx(t.code,{children:`control`}),` is given, the focusable element of that control is saved instead.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findFirstElement(): HTMLElement | undefined`}),` — Finds the first visible, enabled, non-`,c.jsx(t.code,{children:`inert`}),` focusable element inside the container.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findLastElement(): HTMLElement | undefined`}),` — Finds the last visible, enabled, non-`,c.jsx(t.code,{children:`inert`}),` focusable element inside the container.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — Cancels pending animation frames, restores temporary `,c.jsx(t.code,{children:`tabindex`}),`, clears `,c.jsx(t.code,{children:`oldElement`}),`, and stops and releases the global `,c.jsx(t.code,{children:`keydown`}),` listener.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`onUnmounted: () => void`}),` — `,c.jsx(t.code,{children:`DesignLifecycleAbstract`}),` hook that automatically calls `,c.jsx(t.code,{children:`destroy()`}),` on component unmount.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TabIndexInclude`}),` is wired inside `,c.jsx(t.code,{children:`Window`}),` and `,c.jsx(t.code,{children:`MotionTransform`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TabIndexInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    tabIndex: {
      item: TabIndexInclude,
      parameters: () => [
        () => this.i('element').getBody(),
        undefined,
        () => Boolean(this.props.autoTabIndex),
        () => !this.props.disableFocusReturn
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};