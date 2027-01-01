import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SuffixInclude - Suffix Element Rendering Helper`}),`
`,c.jsx(t.h1,{id:`suffixinclude-class`,children:`SuffixInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SuffixInclude`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` manages visibility checks, stable element identification (`,c.jsx(t.code,{children:`id`}),` and `,c.jsx(t.code,{children:`describedby`}),`), lazy `,c.jsx(t.code,{children:`SkeletonInclude`}),` integration, and virtual DOM rendering for component suffix elements (`,c.jsx(t.code,{children:`suffix`}),` prop and `,c.jsx(t.code,{children:`#suffix`}),` slot).`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Prop & Slot Presence Detection`}),` — checks both `,c.jsx(t.code,{children:`props.suffix`}),` via `,c.jsx(t.code,{children:`isFilledOrNumber`}),` (supporting numeric `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`) and `,c.jsx(t.code,{children:`#suffix`}),` slot functions via `,c.jsx(t.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Stable ARIA Identification`}),` — generates a deterministic SSR-safe fallback identifier via `,c.jsx(t.code,{children:`getElementId()`}),`, respects custom `,c.jsx(t.code,{children:`props.suffixId`}),`, and exposes `,c.jsx(t.code,{children:`describedby`}),` (`,c.jsx(t.code,{children:`id`}),` when active, `,c.jsx(t.code,{children:`''`}),` otherwise) for `,c.jsx(t.code,{children:`aria-describedby`}),` wiring.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Skeleton Integration`}),` — resolves `,c.jsx(t.code,{children:`SkeletonInclude`}),` only when `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` is active, avoiding unnecessary skeleton instantiation during normal rendering.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — accepts plain/reactive objects, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter callbacks for both `,c.jsx(t.code,{children:`props`}),` and `,c.jsx(t.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Escaped Rendering & SSR Isomorphism`}),` — renders `,c.jsx(t.code,{children:`props.suffix`}),` as standard escaped Vue text children with `,c.jsx(t.code,{children:`data-event-type="suffix"`}),` and zero browser API dependencies.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the suffix helper with reactive properties, component naming, optional slots, and optional lazy skeleton resolver.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<SuffixProps & SkeletonPropsInclude>>`}),` — Component properties (plain/reactive object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(t.code,{children:`__suffix`}),` subclass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: SuffixSlots`}),` — Optional Vue slots object containing the `,c.jsx(t.code,{children:`suffix`}),` slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SuffixInclude`}),` — Initialized suffix helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

const suffix = new SuffixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(t.h3,{id:`static-checks--state-getters`,children:`Static Checks & State Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: Readonly<SuffixProps>, slots?: SuffixSlots): boolean`}),` — Checks whether `,c.jsx(t.code,{children:`props.suffix`}),` (including `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`) or a `,c.jsx(t.code,{children:`#suffix`}),` slot function is present.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when suffix content is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Returns `,c.jsx(t.code,{children:`props.suffixId`}),` or the generated fallback element ID.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get describedby(): string`}),` — Returns `,c.jsx(t.code,{children:`id`}),` when `,c.jsx(t.code,{children:`is`}),` is `,c.jsx(t.code,{children:`true`}),`, otherwise `,c.jsx(t.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Renders the suffix `,c.jsx(t.code,{children:`<div id="..." class="...__suffix" data-event-type="suffix">`}),` VNode containing `,c.jsx(t.code,{children:`props.suffix`}),` and/or `,c.jsx(t.code,{children:`#suffix`}),` slot content (with skeleton classes when active), or returns `,c.jsx(t.code,{children:`[]`}),` when inactive.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Array with the rendered suffix VNode, or an empty array.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = suffix.render()
`})}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`suffixprops`,children:`SuffixProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?: string | number`}),` — Suffix text or numeric value (including `,c.jsx(t.code,{children:`0`}),` and `,c.jsx(t.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffixId?: string`}),` — Custom identifier for the suffix element.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`suffixslots`,children:`SuffixSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`suffix?(props: any): any`}),` — Named `,c.jsx(t.code,{children:`#suffix`}),` slot for custom suffix markup.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SuffixInclude`}),` is registered lazily in `,c.jsx(t.code,{children:`Field`}),` and `,c.jsx(t.code,{children:`ListItem`}),` via `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

export class CustomField extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    suffix: {
      item: SuffixInclude,
      canCreate: () => SuffixInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item)
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};