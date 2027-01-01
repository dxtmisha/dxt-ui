import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/HeadroomCalculation - Reactive Scroll & Offset Calculator`}),`
`,c.jsx(t.h1,{id:`headroomcalculation-class`,children:`HeadroomCalculation Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`HeadroomCalculation`}),` class is a `,c.jsx(t.strong,{children:`Reactive Calculation Helper Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` used by `,c.jsx(t.code,{children:`HeadroomInclude`}),` to track scroll position and delta, derive sticky state and normalized transformation metrics (`,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`), and compute clamped vertical top offsets for the `,c.jsx(t.code,{children:`disappears`}),` scroll mode.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reactive Scroll State`}),` — exposes Vue `,c.jsx(t.code,{children:`ref`}),` and `,c.jsx(t.code,{children:`computed`}),` primitives (`,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`) that update automatically with scroll changes and reactive `,c.jsx(t.code,{children:`props`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Normalized Transform Metrics`}),` — normalizes `,c.jsx(t.code,{children:`transformThreshold`}),` to a finite non-negative number, clamps `,c.jsx(t.code,{children:`transformValue`}),` to `,c.jsx(t.code,{children:`[0, transformThreshold]`}),`, and computes exact `,c.jsx(t.code,{children:`transformPercent`}),` in `,c.jsx(t.code,{children:`[0, 1]`}),` via direct division (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Progressive Disappears Offset`}),` — calculates smooth hide/reveal vertical offsets clamped between `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`-value`}),`, and `,c.jsx(t.code,{children:`-(height + 64)`}),` (`,c.jsx(t.code,{children:`DISAPPEARS_OFFSET_BUFFER`}),`), delaying hiding until `,c.jsx(t.code,{children:`transformThreshold`}),` is reached.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Reflow Avoidance & Overscroll Safety`}),` — returns `,c.jsx(t.code,{children:`0`}),` immediately before calling `,c.jsx(t.code,{children:`element.getPosition()`}),` when the element is absent, not sticky (`,c.jsx(t.code,{children:`scroll <= 0`}),`, including iOS/macOS elastic overscroll), or within `,c.jsx(t.code,{children:`transformThreshold`}),`, and guarantees `,c.jsx(t.code,{children:`+0`}),` (never `,c.jsx(t.code,{children:`-0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Immutable Event Snapshots`}),` — provides a detached `,c.jsx(t.code,{children:`HeadroomEventItem`}),` snapshot through `,c.jsx(t.code,{children:`eventItem`}),` so consumers cannot mutate internal calculation state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Fluent Chaining & Extensibility`}),` — `,c.jsx(t.code,{children:`update()`}),`, `,c.jsx(t.code,{children:`updateValue()`}),`, `,c.jsx(t.code,{children:`updateDisappears()`}),`, and `,c.jsx(t.code,{children:`reset()`}),` return `,c.jsx(t.code,{children:`this`}),`, while `,c.jsx(t.code,{children:`protected getDisappearsOffset()`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),`, and `,c.jsx(t.code,{children:`valueDifference`}),` allow customization in subclasses.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — performs zero direct browser API calls, delegating all DOM reads to `,c.jsx(t.code,{children:`HeadroomElement`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes reactive scroll, transform, and disappears state bound to headroom properties and the DOM element helper.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Input headroom configuration properties (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: HeadroomElement`}),` — Headroom DOM element helper providing scroll offset and element geometry.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`HeadroomCalculation`}),` — Initialized reactive calculation instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomCalculation, HeadroomElement } from '@dxtmisha/constructor'

const props = { disappears: true, transformThreshold: 100 }
const element = ref<HTMLElement>()
const headroomElement = new HeadroomElement(props, element, new DesignName('d1.headroom'))
const calculation = new HeadroomCalculation(props, headroomElement)
`})}),`
`,c.jsx(t.h3,{id:`public-reactive-properties--getters`,children:`Public Reactive Properties & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly value: Ref<number>`}),` — Current vertical scroll position in pixels (initial value `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly disappearsValue: Ref<number>`}),` — Calculated vertical top offset in pixels for `,c.jsx(t.code,{children:`disappears`}),` mode (`,c.jsx(t.code,{children:`<= 0`}),`, initial value `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly isSticky: ComputedRef<boolean>`}),` — Reactive flag indicating whether `,c.jsx(t.code,{children:`value.value > 0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformValue: ComputedRef<number>`}),` — Scroll transformation offset in pixels clamped between `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`transformThreshold`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly transformPercent: ComputedRef<number>`}),` — Normalized transformation progress ratio in `,c.jsx(t.code,{children:`[0, 1]`}),` (`,c.jsx(t.code,{children:`transformValue / transformThreshold`}),` when `,c.jsx(t.code,{children:`transformThreshold > 0`}),`, otherwise `,c.jsx(t.code,{children:`0`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventItem(): HeadroomEventItem`}),` — Returns a plain snapshot object combining `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`disappearsValue`}),`, `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`, and `,c.jsx(t.code,{children:`valueDifference`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get transformThreshold(): number`}),` — Returns `,c.jsx(t.code,{children:`props.transformThreshold`}),` normalized to a finite non-negative number (`,c.jsx(t.code,{children:`0`}),` when omitted, `,c.jsx(t.code,{children:`<= 0`}),`, `,c.jsx(t.code,{children:`NaN`}),`, or `,c.jsx(t.code,{children:`±Infinity`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`state-updates--reset`,children:`State Updates & Reset`}),`
`,c.jsx(t.h4,{id:`update`,children:c.jsx(t.code,{children:`update`})}),`
`,c.jsxs(t.p,{children:[`Recalculates the current scroll position (`,c.jsx(t.code,{children:`updateValue()`}),`) and recomputes the disappears offset (`,c.jsx(t.code,{children:`updateDisappears()`}),`) in sequence.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.update()
console.log(calculation.eventItem)
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Recomputes `,c.jsx(t.code,{children:`disappearsValue`}),` using `,c.jsx(t.code,{children:`getDisappearsOffset()`}),` when the target element exists and `,c.jsx(t.code,{children:`props.disappears`}),` is enabled; otherwise resets `,c.jsx(t.code,{children:`disappearsValue`}),` to `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateDisappears()
`})}),`
`,c.jsx(t.h4,{id:`updatevalue`,children:c.jsx(t.code,{children:`updateValue`})}),`
`,c.jsxs(t.p,{children:[`Stores the previous `,c.jsx(t.code,{children:`value`}),` into `,c.jsx(t.code,{children:`valuePrevious`}),` and reads the latest scroll position from `,c.jsx(t.code,{children:`element.getScroll()`}),`. Useful to call before `,c.jsx(t.code,{children:`update()`}),` on mount to sync an already-scrolled page with `,c.jsx(t.code,{children:`valueDifference === 0`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.updateValue().update()
`})}),`
`,c.jsx(t.h4,{id:`reset`,children:c.jsx(t.code,{children:`reset`})}),`
`,c.jsxs(t.p,{children:[`Resets `,c.jsx(t.code,{children:`value`}),`, `,c.jsx(t.code,{children:`valuePrevious`}),`, and `,c.jsx(t.code,{children:`disappearsValue`}),` back to `,c.jsx(t.code,{children:`0`}),` (automatically resetting derived `,c.jsx(t.code,{children:`isSticky`}),`, `,c.jsx(t.code,{children:`transformValue`}),`, `,c.jsx(t.code,{children:`transformPercent`}),`, and `,c.jsx(t.code,{children:`valueDifference`}),`).`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`this`}),` — Current `,c.jsx(t.code,{children:`HeadroomCalculation`}),` instance for chaining.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`calculation.reset()
`})}),`
`,c.jsx(t.h3,{id:`protected-members--extensibility`,children:`Protected Members & Extensibility`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valuePrevious: Ref<number>`}),` — Previous scroll position in pixels stored on the last `,c.jsx(t.code,{children:`updateValue()`}),` call.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly valueDifference: ComputedRef<number>`}),` — Scroll delta computed as `,c.jsx(t.code,{children:`valuePrevious.value - value.value`}),` (negative when scrolling down, positive when scrolling up).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDisappearsOffset(): number`}),` — Computes the clamped vertical disappears offset in pixels, returning `,c.jsx(t.code,{children:`0`}),` early without reading element geometry when no element is mounted, `,c.jsx(t.code,{children:`isSticky`}),` is `,c.jsx(t.code,{children:`false`}),`, or `,c.jsx(t.code,{children:`transformThreshold`}),` has not yet been reached.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`headroomeventitem`,children:`HeadroomEventItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: number`}),` — Current scroll position in pixels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Calculated disappears top offset in pixels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSticky: boolean`}),` — Whether the scroll position is greater than `,c.jsx(t.code,{children:`0`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformThreshold: number`}),` — Normalized non-negative transform threshold in pixels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformValue: number`}),` — Clamped transform scroll value in pixels.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`transformPercent: number`}),` — Normalized transform ratio from `,c.jsx(t.code,{children:`0`}),` to `,c.jsx(t.code,{children:`1`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`valueDifference: number`}),` — Difference between previous and current scroll positions in pixels.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};