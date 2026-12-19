import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/ScrollToXInclude - Horizontal Wheel Scroll Helper`}),`
`,c.jsx(n.h1,{id:`scrolltoxinclude-class`,children:`ScrollToXInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`ScrollToXInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` converts vertical mouse-wheel scrolling (`,c.jsx(n.code,{children:`deltaY`}),`) into smooth horizontal `,c.jsx(n.code,{children:`scrollLeft`}),` movement on target container elements while respecting CSS `,c.jsx(n.code,{children:`scroll-snap-type: x mandatory`}),` and Vue declarative event binding.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Declarative Non-Passive `,c.jsx(n.code,{children:`onWheel`}),` Binding`]}),` — exposes `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),` through `,c.jsx(n.code,{children:`binds`}),` so Vue automatically manages listener attachment and teardown with zero memory leaks while allowing `,c.jsx(n.code,{children:`event.preventDefault()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trackpad & Zoom Gesture Protection`}),` — automatically ignores pinch-to-zoom (`,c.jsx(n.code,{children:`event.ctrlKey`}),`) and native horizontal trackpad swipes (`,c.jsx(n.code,{children:`event.deltaX !== 0`}),`) so browser zoom and native 2D scrolling remain unobstructed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scroll-Boundary Release`}),` — checks horizontal overflow (`,c.jsx(n.code,{children:`scrollWidth > clientWidth`}),`) and edges (`,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`scrollWidth - clientWidth`}),`) so parent vertical scrolling resumes smoothly once a boundary is reached.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Scroll-Snap Awareness`}),` — checks computed `,c.jsx(n.code,{children:`scrollSnapType`}),` via `,c.jsx(n.code,{children:`getComputedStyle`}),` under an `,c.jsx(n.code,{children:`isDomRuntime()`}),` guard and skips interception when `,c.jsx(n.code,{children:`'x mandatory'`}),` is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Element Target`]}),` — accepts a Vue `,c.jsx(n.code,{children:`Ref<HTMLElement | undefined>`}),`, a direct `,c.jsx(n.code,{children:`HTMLElement`}),`, or a getter callback via `,c.jsx(n.code,{children:`executeFunctionRef`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stable Bound Handler`}),` — defines `,c.jsx(n.code,{children:`onScrollToX`}),` as a `,c.jsx(n.code,{children:`readonly`}),` arrow-function property, keeping reference stability across re-renders.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — performs zero browser API calls during server-side rendering.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes horizontal wheel scrolling for the target scrollable container element.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: RefOrNormalOrFunction<HTMLElement | undefined>`}),` — Target scrollable `,c.jsx(n.code,{children:`HTMLElement`}),`, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter callback.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ScrollToXInclude`}),` — Initialized horizontal scroll helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { ScrollToXInclude } from '@dxtmisha/constructor'

const container = ref<HTMLElement>()
const scrollToX = new ScrollToXInclude(container)
`})}),`
`,c.jsx(n.h3,{id:`event-binding--handling`,children:`Event Binding & Handling`}),`
`,c.jsx(n.h4,{id:`binds`,children:c.jsx(n.code,{children:`binds`})}),`
`,c.jsx(n.p,{children:`Getter returning the VNode event binding map for attaching the non-passive wheel listener to the scrollable container.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`ConstrBind`}),` — Object `,c.jsx(n.code,{children:`{ onWheel: this.onScrollToX }`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const binds = scrollToX.binds
`})}),`
`,c.jsx(n.h4,{id:`onscrolltox`,children:c.jsx(n.code,{children:`onScrollToX`})}),`
`,c.jsxs(n.p,{children:[`Bound `,c.jsx(n.code,{children:`wheel`}),` event handler. When the resolved element exists, `,c.jsx(n.code,{children:`event.ctrlKey`}),` is `,c.jsx(n.code,{children:`false`}),`, `,c.jsx(n.code,{children:`event.deltaX === 0`}),`, `,c.jsx(n.code,{children:`event.deltaY !== 0`}),`, CSS `,c.jsx(n.code,{children:`scrollSnapType !== 'x mandatory'`}),`, and horizontal scroll has not reached its boundary, calls `,c.jsx(n.code,{children:`event.preventDefault()`}),` and increments `,c.jsx(n.code,{children:`element.scrollLeft`}),` by `,c.jsx(n.code,{children:`Number(event.deltaY)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`event: WheelEvent`}),` — Native browser wheel event.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`void`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`scrollToX.onScrollToX(wheelEvent)
`})}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ScrollToXInclude`}),` is wired into `,c.jsx(n.code,{children:`HorizontalScroll`}),` through `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrBind, type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};