import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/HeadroomCalculation - Reactive Scroll & Offset Calculator`}),`
`,c.jsx(n.h1,{id:`headroomcalculation-class`,children:`HeadroomCalculation Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`HeadroomCalculation`}),` class is a `,c.jsx(n.strong,{children:`Reactive Calculation Helper Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(n.code,{children:`HeadroomInclude`}),` to track scroll position and delta, derive sticky state and normalized transformation metrics (`,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`), and compute clamped vertical top offsets for the `,c.jsx(n.code,{children:`disappears`}),` scroll mode.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reactive Scroll State`}),` — exposes Vue `,c.jsx(n.code,{children:`ref`}),` and `,c.jsx(n.code,{children:`computed`}),` primitives (`,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`) that update automatically with scroll changes and reactive `,c.jsx(n.code,{children:`props`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Normalized Transform Metrics`}),` — normalizes `,c.jsx(n.code,{children:`transformThreshold`}),` to a finite non-negative number, clamps `,c.jsx(n.code,{children:`transformValue`}),` to `,c.jsx(n.code,{children:`[0, transformThreshold]`}),`, and computes exact `,c.jsx(n.code,{children:`transformPercent`}),` in `,c.jsx(n.code,{children:`[0, 1]`}),` via direct division (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Progressive Disappears Offset`}),` — calculates smooth hide/reveal vertical offsets clamped between `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`-value`}),`, and `,c.jsx(n.code,{children:`-(height + 64)`}),` (`,c.jsx(n.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), delaying hiding until `,c.jsx(n.code,{children:`transformThreshold`}),` is reached.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Reflow Avoidance & Overscroll Safety`}),` — returns `,c.jsx(n.code,{children:`0`}),` immediately before calling `,c.jsx(n.code,{children:`element.getPosition()`}),` when the element is absent, not sticky (`,c.jsx(n.code,{children:`scroll <= 0`}),`, including iOS/macOS elastic overscroll), or within `,c.jsx(n.code,{children:`transformThreshold`}),`, and guarantees `,c.jsx(n.code,{children:`+0`}),` (never `,c.jsx(n.code,{children:`-0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Immutable Event Snapshots`}),` — provides a detached `,c.jsx(n.code,{children:`HeadroomEventItem`}),` snapshot through `,c.jsx(n.code,{children:`eventItem`}),` so consumers cannot mutate internal calculation state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Fluent Chaining & Extensibility`}),` — `,c.jsx(n.code,{children:`update()`}),`, `,c.jsx(n.code,{children:`updateValue()`}),`, `,c.jsx(n.code,{children:`updateDisappears()`}),`, and `,c.jsx(n.code,{children:`reset()`}),` return `,c.jsx(n.code,{children:`this`}),`, while `,c.jsx(n.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),`, and `,c.jsx(n.code,{children:`valueDifference`}),` allow customization in subclasses.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — performs zero direct browser API calls, delegating all DOM reads to `,c.jsx(n.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes reactive scroll, transform, and disappears state bound to headroom properties and the DOM element helper.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(n.code,{children:`scrollElement`}),`, `,c.jsx(n.code,{children:`disappears`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element: HeadroomElement`}),` — Headroom DOM element helper providing scroll offset and element geometry.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`HeadroomCalculation`}),` — Initialized reactive calculation instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(n.h3,{id:`public-reactive-properties--getters`,children:`Public Reactive Properties & Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly value: Ref<number>`}),` — Current vertical scroll position in pixels (initial value `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly disappearsValue: Ref<number>`}),` — Calculated vertical top offset in pixels for `,c.jsx(n.code,{children:`disappears`}),` mode (`,c.jsx(n.code,{children:`<= 0`}),`, initial value `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Reactive flag indicating whether `,c.jsx(n.code,{children:`value.value > 0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Scroll transformation offset in pixels clamped between `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Normalized transformation progress ratio in `,c.jsx(n.code,{children:`[0, 1]`}),` (`,c.jsx(n.code,{children:`transformValue / transformThreshold`}),` when `,c.jsx(n.code,{children:`transformThreshold > 0`}),`, otherwise `,c.jsx(n.code,{children:`0`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get eventItem(): HeadroomEventItem`}),` — Returns a plain snapshot object combining `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`disappearsValue`}),`, `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformThreshold`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`, and `,c.jsx(n.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get transformThreshold(): number`}),` — Returns `,c.jsx(n.code,{children:`props.transformThreshold`}),` normalized to a finite non-negative number (`,c.jsx(n.code,{children:`0`}),` when omitted, `,c.jsx(n.code,{children:`<= 0`}),`, `,c.jsx(n.code,{children:`NaN`}),`, or `,c.jsx(n.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`state-updates--reset`,children:`State Updates & Reset`}),`
`,c.jsx(n.h4,{id:`update`,children:c.jsx(n.code,{children:`update`})}),`
`,c.jsxs(n.p,{children:[`Recalculates the current scroll position (`,c.jsx(n.code,{children:`updateValue()`}),`) and recomputes the disappears offset (`,c.jsx(n.code,{children:`updateDisappears()`}),`) in sequence.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(n.h4,{id:`updatedisappears`,children:c.jsx(n.code,{children:`updateDisappears`})}),`
`,c.jsxs(n.p,{children:[`Recomputes `,c.jsx(n.code,{children:`disappearsValue`}),` using `,c.jsx(n.code,{children:`getDisappearsOffset()`}),` when the target element exists and `,c.jsx(n.code,{children:`props.disappears`}),` is enabled; otherwise resets `,c.jsx(n.code,{children:`disappearsValue`}),` to `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(n.h4,{id:`updatevalue`,children:c.jsx(n.code,{children:`updateValue`})}),`
`,c.jsxs(n.p,{children:[`Stores the previous `,c.jsx(n.code,{children:`value`}),` into `,c.jsx(n.code,{children:`valuePrevious`}),` and reads the latest scroll position from `,c.jsx(n.code,{children:`element.getScroll()`}),`. Useful to call before `,c.jsx(n.code,{children:`update()`}),` on mount to sync an already-scrolled page with `,c.jsx(n.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(n.h4,{id:`reset`,children:c.jsx(n.code,{children:`reset`})}),`
`,c.jsxs(n.p,{children:[`Resets `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`valuePrevious`}),`, and `,c.jsx(n.code,{children:`disappearsValue`}),` back to `,c.jsx(n.code,{children:`0`}),` (automatically resetting derived `,c.jsx(n.code,{children:`isSticky`}),`, `,c.jsx(n.code,{children:`transformValue`}),`, `,c.jsx(n.code,{children:`transformPercent`}),`, and `,c.jsx(n.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`this`}),` — Current `,c.jsx(n.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(n.h3,{id:`protected-members--extensibility`,children:`Protected Members & Extensibility`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Previous scroll position in pixels stored on the last `,c.jsx(n.code,{children:`updateValue()`}),` call.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Scroll delta computed as `,c.jsx(n.code,{children:`valuePrevious.value - value.value`}),` (negative when scrolling down, positive when scrolling up).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDisappearsOffset(): number`}),` — Computes the clamped vertical disappears offset in pixels, returning `,c.jsx(n.code,{children:`0`}),` early without reading element geometry when no element is mounted, `,c.jsx(n.code,{children:`isSticky`}),` is `,c.jsx(n.code,{children:`false`}),`, or `,c.jsx(n.code,{children:`transformThreshold`}),` has not yet been reached.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: number`}),` — Current scroll position in pixels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disappearsValue: number`}),` — Calculated disappears top offset in pixels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSticky: boolean`}),` — Whether the scroll position is greater than `,c.jsx(n.code,{children:`0`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformThreshold: number`}),` — Normalized non-negative transform threshold in pixels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformValue: number`}),` — Clamped transform scroll value in pixels.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`transformPercent: number`}),` — Normalized transform ratio from `,c.jsx(n.code,{children:`0`}),` to `,c.jsx(n.code,{children:`1`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`valueDifference: number`}),` — Difference between previous and current scroll positions in pixels.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};