import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/TabIndexInclude - Focus Trap & Tab Index Management`}),`
`,c.jsx(n.h1,{id:`tabindexinclude-class`,children:`TabIndexInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`TabIndexInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` extends `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` to manage accessible keyboard focus trapping (`,c.jsx(n.code,{children:`Tab`}),` / `,c.jsx(n.code,{children:`Shift+Tab`}),`), initial focus placement, and safe focus restoration for overlays such as `,c.jsx(n.code,{children:`Window`}),` and `,c.jsx(n.code,{children:`MotionTransform`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Accessible Focus Trap & IME Safety`}),` — wraps `,c.jsx(n.code,{children:`Tab`}),` and `,c.jsx(n.code,{children:`Shift+Tab`}),` cyclically between the first and last visible focusable elements inside a container while ignoring `,c.jsx(n.code,{children:`event.isComposing`}),` IME sessions and inactive states.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Shadow DOM-Aware Focus Restoration`}),` — captures `,c.jsx(n.code,{children:`document.activeElement`}),` (including open `,c.jsx(n.code,{children:`ShadowRoot`}),` active elements) via `,c.jsx(n.code,{children:`updateOldElement()`}),` and restores focus asynchronously via `,c.jsx(n.code,{children:`requestAnimationFrame`}),` only when focus is lost to `,c.jsx(n.code,{children:`document.body`}),` or a detached node.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Container Fallback Focus`}),` — when a container has no focusable children, temporarily applies `,c.jsx(n.code,{children:`tabindex="-1"`}),`, focuses the container, and guarantees restoration of the original `,c.jsx(n.code,{children:`tabindex`}),` attribute on the next frame, `,c.jsx(n.code,{children:`reset()`}),`, `,c.jsx(n.code,{children:`destroy()`}),`, or container switch.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Container Binding`]}),` — accepts Vue `,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, getter callbacks, or direct `,c.jsx(n.code,{children:`HTMLElement`}),` instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism & Automatic Teardown`}),` — guards all browser DOM calls with `,c.jsx(n.code,{children:`isDomRuntime()`}),` and disposes listeners, pending animation frames, and temporary attributes automatically on `,c.jsx(n.code,{children:`onUnmounted()`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the focus trap manager with a target container reference and optional activation gates.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<E | undefined>`}),` — Target container element (`,c.jsx(n.code,{children:`Ref`}),`, `,c.jsx(n.code,{children:`ComputedRef`}),`, getter callback, or direct `,c.jsx(n.code,{children:`HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`active?: () => boolean`}),` — Callback controlling whether focus management is active (default `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeOpen?: () => boolean`}),` — Callback controlling whether focus is moved into the container on open (default `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`activeClose?: () => boolean`}),` — Callback controlling whether focus is restored to `,c.jsx(n.code,{children:`oldElement`}),` on close (default `,c.jsx(n.code,{children:`() => true`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TabIndexInclude<E>`}),` — Initialized focus manager instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { TabIndexInclude } from '@dxtmisha/constructor'

const containerElement = ref<HTMLElement>()
const tabIndex = new TabIndexInclude(
  containerElement,
  () => true,
  () => true,
  () => true
)
`})}),`
`,c.jsx(n.h3,{id:`focus-control`,children:`Focus Control`}),`
`,c.jsx(n.h4,{id:`goto`,children:c.jsx(n.code,{children:`goTo`})}),`
`,c.jsxs(n.p,{children:[`Cancels any pending focus reset frame, moves focus to the first focusable descendant (or temporarily focuses the container itself), and starts the `,c.jsx(n.code,{children:`keydown`}),` trap listener on `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.updateOldElement()
tabIndex.goTo()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Cancels pending frames, restores any temporary container `,c.jsx(n.code,{children:`tabindex`}),`, stops the `,c.jsx(n.code,{children:`keydown`}),` trap listener, and schedules focus restoration to `,c.jsx(n.code,{children:`oldElement`}),` via `,c.jsx(n.code,{children:`requestAnimationFrame`}),` when `,c.jsx(n.code,{children:`active()`}),` and `,c.jsx(n.code,{children:`activeClose()`}),` are enabled.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.reset()
`})}),`
`,c.jsx(n.h4,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsxs(n.p,{children:[`Activates or deactivates focus management by delegating to `,c.jsx(n.code,{children:`goTo()`}),` when `,c.jsx(n.code,{children:`status`}),` is `,c.jsx(n.code,{children:`true`}),` or `,c.jsx(n.code,{children:`reset()`}),` when `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status: boolean`}),` — Target activation state.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`TabIndexInclude`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`tabIndex.toggle(isOpen.value)
`})}),`
`,c.jsx(n.h3,{id:`element-queries--lifecycle`,children:`Element Queries & Lifecycle`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`updateOldElement(): void`}),` — Captures the currently focused element (including active elements inside an open `,c.jsx(n.code,{children:`ShadowRoot`}),`) for later restoration. If nothing is focused and the fifth constructor argument `,c.jsx(n.code,{children:`control`}),` is given, the focusable element of that control is saved instead.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findFirstElement(): HTMLElement | undefined`}),` — Finds the first visible, enabled, non-`,c.jsx(n.code,{children:`inert`}),` focusable element inside the container.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findLastElement(): HTMLElement | undefined`}),` — Finds the last visible, enabled, non-`,c.jsx(n.code,{children:`inert`}),` focusable element inside the container.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — Cancels pending animation frames, restores temporary `,c.jsx(n.code,{children:`tabindex`}),`, clears `,c.jsx(n.code,{children:`oldElement`}),`, and stops and releases the global `,c.jsx(n.code,{children:`keydown`}),` listener.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`onUnmounted: () => void`}),` — `,c.jsx(n.code,{children:`DesignLifecycleAbstract`}),` hook that automatically calls `,c.jsx(n.code,{children:`destroy()`}),` on component unmount.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TabIndexInclude`}),` is wired inside `,c.jsx(n.code,{children:`Window`}),` and `,c.jsx(n.code,{children:`MotionTransform`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};