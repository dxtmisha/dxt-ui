import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/ScrollToXInclude - Horizontal Wheel Scroll Helper`}),`
`,c.jsx(t.h1,{id:`scrolltoxinclude-class`,children:`ScrollToXInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`ScrollToXInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` converts vertical mouse-wheel scrolling (`,c.jsx(t.code,{children:`deltaY`}),`) into smooth horizontal `,c.jsx(t.code,{children:`scrollLeft`}),` movement on target container elements while respecting CSS `,c.jsx(t.code,{children:`scroll-snap-type: x mandatory`}),` and Vue declarative event binding.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Declarative Non-Passive `,c.jsx(t.code,{children:`onWheel`}),` Binding`]}),` — exposes `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),` through `,c.jsx(t.code,{children:`binds`}),` so Vue automatically manages listener attachment and teardown with zero memory leaks while allowing `,c.jsx(t.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Trackpad & Zoom Gesture Protection`}),` — automatically ignores pinch-to-zoom (`,c.jsx(t.code,{children:`event.ctrlKey`}),`) and native horizontal trackpad swipes (`,c.jsx(t.code,{children:`event.deltaX !== 0`}),`) so browser zoom and native 2D scrolling remain unobstructed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scroll-Boundary Release`}),` — checks horizontal overflow (`,c.jsx(t.code,{children:`scrollWidth > clientWidth`}),`) and edges (`,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`scrollWidth - clientWidth`}),`) so parent vertical scrolling resumes smoothly once a boundary is reached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Scroll-Snap Awareness`}),` — checks computed `,c.jsx(t.code,{children:`scrollSnapType`}),` via `,c.jsx(t.code,{children:`getComputedStyle`}),` under an `,c.jsx(t.code,{children:`isDomRuntime()`}),` guard and skips interception when `,c.jsx(t.code,{children:`'x mandatory'`}),` is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Element Target`]}),` — accepts a Vue `,c.jsx(t.code,{children:`Ref<HTMLElement | undefined>`}),`, a direct `,c.jsx(t.code,{children:`HTMLElement`}),`, or a getter callback via `,c.jsx(t.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stable Bound Handler`}),` — defines `,c.jsx(t.code,{children:`onScrollToX`}),` as a `,c.jsx(t.code,{children:`readonly`}),` arrow-function property, keeping reference stability across re-renders.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — performs zero browser API calls during server-side rendering.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes horizontal wheel scrolling for the target scrollable container element.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Target scrollable `,c.jsx(t.code,{children:`HTMLElement`}),`, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter callback.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ScrollToXInclude`}),` — Initialized horizontal scroll helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(t.h3,{id:`event-binding--handling`,children:`Event Binding & Handling`}),`
`,c.jsx(t.h4,{id:`binds`,children:c.jsx(t.code,{children:`binds`})}),`
`,c.jsx(t.p,{children:`Getter returning the VNode event binding map for attaching the non-passive wheel listener to the scrollable container.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`ConstrBind`}),` — Object `,c.jsx(t.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(t.h4,{id:`onscrolltox`,children:c.jsx(t.code,{children:`onScrollToX`})}),`
`,c.jsxs(t.p,{children:[`Bound `,c.jsx(t.code,{children:`wheel`}),` event handler. When the resolved element exists, `,c.jsx(t.code,{children:`event.ctrlKey`}),` is `,c.jsx(t.code,{children:`false`}),`, `,c.jsx(t.code,{children:`event.deltaX === 0`}),`, `,c.jsx(t.code,{children:`event.deltaY !== 0`}),`, CSS `,c.jsx(t.code,{children:`scrollSnapType !== 'x mandatory'`}),`, and horizontal scroll has not reached its boundary, calls `,c.jsx(t.code,{children:`event.preventDefault()`}),` and increments `,c.jsx(t.code,{children:`element.scrollLeft`}),` by `,c.jsx(t.code,{children:`Number(event.deltaY)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`event: WheelEvent`}),` — Native browser wheel event.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`void`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ScrollToXInclude`}),` is wired into `,c.jsx(t.code,{children:`HorizontalScroll`}),` through `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { ScrollToXInclude } from '@dxtmisha/constructor'

export class CustomHorizontalScroll extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    scroll: {
      item: ScrollToXInclude,
      parameters: () => [this.element]
    }
  }

  get binds(): ConstrBind {
    return this.i('scroll').binds
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};