import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/HeadroomElement - DOM & Scroll Geometry Manager`}),`
`,c.jsx(t.h1,{id:`headroomelement-class`,children:`HeadroomElement Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`HeadroomElement`}),` class is a `,c.jsx(t.strong,{children:`DOM Helper Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(t.code,{children:`HeadroomInclude`}),` and `,c.jsx(t.code,{children:`HeadroomCalculation`}),` to resolve the scroll target element or `,c.jsx(t.code,{children:`window`}),`, measure element geometry relative to the scroll container, and perform change-checked updates of `,c.jsx(t.code,{children:`data-headroom*`}),` attributes and CSS custom properties.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Scroll Target Resolution`}),` — resolves `,c.jsx(t.code,{children:`scrollElement`}),` from a non-empty CSS selector string, `,c.jsx(t.code,{children:`HTMLElement`}),`, `,c.jsx(t.code,{children:`Window`}),`, or falls back to `,c.jsx(t.code,{children:`window`}),` when omitted, empty/whitespace-only, or unmatched in the DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Relative Geometry Calculation`}),` — computes element `,c.jsx(t.code,{children:`height`}),` and `,c.jsx(t.code,{children:`top`}),` relative to the active scroll container by subtracting `,c.jsx(t.code,{children:`getScrollElementTop()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Change-Checked DOM Updates`}),` — skips redundant `,c.jsx(t.code,{children:`dataset`}),` writes via `,c.jsx(t.code,{children:`setElementItemDataset`}),` and skips unchanged CSS variable writes/removals via `,c.jsx(t.code,{children:`getPropertyValue`}),` checks across scroll frames.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Design Token CSS Variables`}),` — updates component-scoped CSS custom properties (`,c.jsx(t.code,{children:`--<name>-sys-top`}),`, `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),`, `,c.jsx(t.code,{children:`--<name>-sys-difference`}),`) via `,c.jsx(t.code,{children:`DesignName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`State Dataset Attributes`}),` — synchronizes `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`), and `,c.jsx(t.code,{children:`data-headroom-transform`}),` (positive threshold or removal) on the target element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Method Chaining & Extensibility`}),` — update methods return `,c.jsx(t.code,{children:`this`}),` for concise sequential DOM updates, while `,c.jsx(t.code,{children:`protected getDirection()`}),` and `,c.jsx(t.code,{children:`protected getSticky()`}),` provide override hooks for subclasses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — checks `,c.jsx(t.code,{children:`isDomRuntime()`}),` before falling back to `,c.jsx(t.code,{children:`window`}),` or reading scroll container geometry, returning `,c.jsx(t.code,{children:`undefined`}),` or zeroed metrics on the server.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the DOM helper for Headroom geometry measurements and element updates.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Vue reactive reference to the target headroom HTML element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component BEM and CSS variable naming helper.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`HeadroomElement`}),` — Initialized DOM helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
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
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventElement(): ElementOrWindow | undefined`}),` — Resolves and returns the scroll listening target (`,c.jsx(t.code,{children:`Element`}),` or `,c.jsx(t.code,{children:`Window`}),`) via `,c.jsx(t.code,{children:`getElementOrWindow`}),` when `,c.jsx(t.code,{children:`scrollElement`}),` is provided and is not an empty or whitespace-only string; falls back to `,c.jsx(t.code,{children:`window`}),` in a DOM runtime when unset or unmatched; returns `,c.jsx(t.code,{children:`undefined`}),` outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`element--geometry-reading`,children:`Element & Geometry Reading`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Returns the current target HTML element from `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPosition(): HeadroomElementRect`}),` — Returns `,c.jsx(t.code,{children:`{ height, top }`}),` for the target element relative to the scroll container, or `,c.jsx(t.code,{children:`{ height: 0, top: 0 }`}),` when the target element is `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScroll(): number`}),` — Returns the current vertical scroll offset (`,c.jsx(t.code,{children:`scrollY`}),` for `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`scrollTop`}),` for `,c.jsx(t.code,{children:`Element`}),`), or `,c.jsx(t.code,{children:`0`}),` when unavailable.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScrollElementTop(): number`}),` — Returns the top viewport offset of a custom scroll container element in pixels, or `,c.jsx(t.code,{children:`0`}),` when scrolling `,c.jsx(t.code,{children:`window`}),`, with targets lacking `,c.jsx(t.code,{children:`getBoundingClientRect`}),`, or outside a DOM runtime.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`dom--style-updates`,children:`DOM & Style Updates`}),`
`,c.jsx(t.h4,{id:`updatedata`,children:c.jsx(t.code,{children:`updateData`})}),`
`,c.jsxs(t.p,{children:[`Updates `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`), and `,c.jsx(t.code,{children:`data-headroom-transform`}),` (positive `,c.jsx(t.code,{children:`transformThreshold`}),`, or removed when `,c.jsx(t.code,{children:`<= 0`}),` or `,c.jsx(t.code,{children:`NaN`}),`) on the target HTML element via `,c.jsx(t.code,{children:`setElementItemDataset`}),`, skipping DOM writes when values have not changed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Calculated headroom scroll and transform metrics.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateData({
  value: 120,
  disappearsValue: -40,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 100,
  transformPercent: 1,
  valueDifference: -20
})
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Sets or removes the `,c.jsx(t.code,{children:`--<name>-sys-top`}),` CSS custom property depending on whether `,c.jsx(t.code,{children:`props.disappears`}),` is enabled, skipping redundant writes and removals when the inline style property has not changed.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Calculated top offset in pixels.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateDisappears(-48)
`})}),`
`,c.jsx(t.h4,{id:`updatetransform`,children:c.jsx(t.code,{children:`updateTransform`})}),`
`,c.jsxs(t.p,{children:[`Writes `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),`, and `,c.jsx(t.code,{children:`--<name>-sys-difference`}),` CSS custom properties onto the target element only when their values change.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Calculated headroom scroll and transform metrics.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomElement`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateTransform({
  value: 50,
  disappearsValue: 0,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 50,
  transformPercent: 0.5,
  valueDifference: -50
})
`})}),`
`,c.jsx(t.h3,{id:`protected-helper-methods`,children:`Protected Helper Methods`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirection(valueDifference: number): 'down' | 'up' | 'none'`}),` — Maps the scroll offset difference to `,c.jsx(t.code,{children:`'down'`}),` (`,c.jsx(t.code,{children:`< 0`}),`), `,c.jsx(t.code,{children:`'up'`}),` (`,c.jsx(t.code,{children:`> 0`}),`), or `,c.jsx(t.code,{children:`'none'`}),` (`,c.jsx(t.code,{children:`0`}),` / `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSticky(isSticky: boolean): 'sticky' | 'none'`}),` — Maps the sticky boolean flag to `,c.jsx(t.code,{children:`'sticky'`}),` or `,c.jsx(t.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`headroomelementrect`,children:`HeadroomElementRect`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Element height in pixels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`top: number`}),` — Element top offset relative to the scroll container in pixels.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};