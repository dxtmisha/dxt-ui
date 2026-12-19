import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/HeadroomElement - DOM & Scroll Geometry Manager`}),`
`,c.jsx(n.h1,{id:`headroomelement-class`,children:`HeadroomElement Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`HeadroomElement`}),` class is a `,c.jsx(n.strong,{children:`DOM Helper Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(n.code,{children:`HeadroomInclude`}),` and `,c.jsx(n.code,{children:`HeadroomCalculation`}),` to resolve the scroll target element or `,c.jsx(n.code,{children:`window`}),`, measure element geometry relative to the scroll container, and perform change-checked updates of `,c.jsx(n.code,{children:`data-headroom*`}),` attributes and CSS custom properties.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Scroll Target Resolution`}),` — resolves `,c.jsx(n.code,{children:`scrollElement`}),` from a non-empty CSS selector string, `,c.jsx(n.code,{children:`HTMLElement`}),`, `,c.jsx(n.code,{children:`Window`}),`, or falls back to `,c.jsx(n.code,{children:`window`}),` when omitted, empty/whitespace-only, or unmatched in the DOM.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Relative Geometry Calculation`}),` — computes element `,c.jsx(n.code,{children:`height`}),` and `,c.jsx(n.code,{children:`top`}),` relative to the active scroll container by subtracting `,c.jsx(n.code,{children:`getScrollElementTop()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Change-Checked DOM Updates`}),` — skips redundant `,c.jsx(n.code,{children:`dataset`}),` writes via `,c.jsx(n.code,{children:`setElementItemDataset`}),` and skips unchanged CSS variable writes/removals via `,c.jsx(n.code,{children:`getPropertyValue`}),` checks across scroll frames.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Design Token CSS Variables`}),` — updates component-scoped CSS custom properties (`,c.jsx(n.code,{children:`--<name>-sys-top`}),`, `,c.jsx(n.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(n.code,{children:`--<name>-sys-value`}),`, `,c.jsx(n.code,{children:`--<name>-sys-percent`}),`, `,c.jsx(n.code,{children:`--<name>-sys-difference`}),`) via `,c.jsx(n.code,{children:`DesignName`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`State Dataset Attributes`}),` — synchronizes `,c.jsx(n.code,{children:`data-headroom`}),` (`,c.jsx(n.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(n.code,{children:`data-headroom-direction`}),` (`,c.jsx(n.code,{children:`'down' | 'up' | 'none'`}),`), and `,c.jsx(n.code,{children:`data-headroom-transform`}),` (positive threshold or removal) on the target element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Method Chaining & Extensibility`}),` — update methods return `,c.jsx(n.code,{children:`this`}),` for concise sequential DOM updates, while `,c.jsx(n.code,{children:`protected getDirection()`}),` and `,c.jsx(n.code,{children:`protected getSticky()`}),` provide override hooks for subclasses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(n.code,{children:`isDomRuntime()`}),` before falling back to `,c.jsx(n.code,{children:`window`}),` or reading scroll container geometry, returning `,c.jsx(n.code,{children:`undefined`}),` or zeroed metrics on the server.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the DOM helper for Headroom geometry measurements and element updates.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target headroom HTML element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component BEM and CSS variable naming helper.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`HeadroomElement`}),` — Initialized DOM helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomElement } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const naming = new DesignName('d1.headroom')
const headroomElement = new HeadroomElement(
  { disappears: true, transformThreshold: 100 },
  element,
  naming
)
`})}),`
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get eventElement(): ElementOrWindow | undefined`}),` — Resolves and returns the scroll listening target (`,c.jsx(n.code,{children:`Element`}),` or `,c.jsx(n.code,{children:`Window`}),`) via `,c.jsx(n.code,{children:`getElementOrWindow`}),` when `,c.jsx(n.code,{children:`scrollElement`}),` is provided and is not an empty or whitespace-only string; falls back to `,c.jsx(n.code,{children:`window`}),` in a DOM runtime when unset or unmatched; returns `,c.jsx(n.code,{children:`undefined`}),` outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`element--geometry-reading`,children:`Element & Geometry Reading`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): HTMLElement | undefined`}),` — Returns the current target HTML element from `,c.jsx(n.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getPosition(): HeadroomElementRect`}),` — Returns `,c.jsx(n.code,{children:`{ height, top }`}),` for the target element relative to the scroll container, or `,c.jsx(n.code,{children:`{ height: 0, top: 0 }`}),` when the target element is `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScroll(): number`}),` — Returns the current vertical scroll offset (`,c.jsx(n.code,{children:`scrollY`}),` for `,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`scrollTop`}),` for `,c.jsx(n.code,{children:`Element`}),`), or `,c.jsx(n.code,{children:`0`}),` when unavailable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getScrollElementTop(): number`}),` — Returns the top viewport offset of a custom scroll container element in pixels, or `,c.jsx(n.code,{children:`0`}),` when scrolling `,c.jsx(n.code,{children:`window`}),`, with targets lacking `,c.jsx(n.code,{children:`getBoundingClientRect`}),`, or outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`dom--style-updates`,children:`DOM & Style Updates`}),`
`,c.jsx(n.h4,{id:`updatedata`,children:c.jsx(n.code,{children:`updateData`})}),`
`,c.jsxs(n.p,{children:[`Updates `,c.jsx(n.code,{children:`data-headroom`}),` (`,c.jsx(n.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(n.code,{children:`data-headroom-direction`}),` (`,c.jsx(n.code,{children:`'down' | 'up' | 'none'`}),`), and `,c.jsx(n.code,{children:`data-headroom-transform`}),` (positive `,c.jsx(n.code,{children:`transformThreshold`}),`, or removed when `,c.jsx(n.code,{children:`<= 0`}),` or `,c.jsx(n.code,{children:`NaN`}),`) on the target HTML element via `,c.jsx(n.code,{children:`setElementItemDataset`}),`, skipping DOM writes when values have not changed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Calculated headroom scroll and transform metrics.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateData({
  value: 120,
  disappearsValue: -40,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 100,
  transformPercent: 1,
  valueDifference: -20
})
`})}),`
`,c.jsx(n.h4,{id:`updatedisappears`,children:c.jsx(n.code,{children:`updateDisappears`})}),`
`,c.jsxs(n.p,{children:[`Sets or removes the `,c.jsx(n.code,{children:`--<name>-sys-top`}),` CSS custom property depending on whether `,c.jsx(n.code,{children:`props.disappears`}),` is enabled, skipping redundant writes and removals when the inline style property has not changed.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappearsValue: number`}),` — Calculated top offset in pixels.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateDisappears(-48)
`})}),`
`,c.jsx(n.h4,{id:`updatetransform`,children:c.jsx(n.code,{children:`updateTransform`})}),`
`,c.jsxs(n.p,{children:[`Writes `,c.jsx(n.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(n.code,{children:`--<name>-sys-value`}),`, `,c.jsx(n.code,{children:`--<name>-sys-percent`}),`, and `,c.jsx(n.code,{children:`--<name>-sys-difference`}),` CSS custom properties onto the target element only when their values change.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Calculated headroom scroll and transform metrics.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`headroomElement.updateTransform({
  value: 50,
  disappearsValue: 0,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 50,
  transformPercent: 0.5,
  valueDifference: -50
})
`})}),`
`,c.jsx(n.h3,{id:`protected-helper-methods`,children:`Protected Helper Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDirection(valueDifference: number): 'down' | 'up' | 'none'`}),` — Maps the scroll offset difference to `,c.jsx(n.code,{children:`'down'`}),` (`,c.jsx(n.code,{children:`< 0`}),`), `,c.jsx(n.code,{children:`'up'`}),` (`,c.jsx(n.code,{children:`> 0`}),`), or `,c.jsx(n.code,{children:`'none'`}),` (`,c.jsx(n.code,{children:`0`}),` / `,c.jsx(n.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getSticky(isSticky: boolean): 'sticky' | 'none'`}),` — Maps the sticky boolean flag to `,c.jsx(n.code,{children:`'sticky'`}),` or `,c.jsx(n.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`headroomelementrect`,children:`HeadroomElementRect`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — Element height in pixels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`top: number`}),` — Element top offset relative to the scroll container in pixels.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};