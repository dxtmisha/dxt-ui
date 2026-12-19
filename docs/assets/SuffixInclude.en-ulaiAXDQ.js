import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/SuffixInclude - Suffix Element Rendering Helper`}),`
`,c.jsx(n.h1,{id:`suffixinclude-class`,children:`SuffixInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SuffixInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` manages visibility checks, stable element identification (`,c.jsx(n.code,{children:`id`}),` and `,c.jsx(n.code,{children:`describedby`}),`), lazy `,c.jsx(n.code,{children:`SkeletonInclude`}),` integration, and virtual DOM rendering for component suffix elements (`,c.jsx(n.code,{children:`suffix`}),` prop and `,c.jsx(n.code,{children:`#suffix`}),` slot).`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Prop & Slot Presence Detection`}),` — checks both `,c.jsx(n.code,{children:`props.suffix`}),` via `,c.jsx(n.code,{children:`isFilledOrNumber`}),` (supporting numeric `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`) and `,c.jsx(n.code,{children:`#suffix`}),` slot functions via `,c.jsx(n.code,{children:`isFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Stable ARIA Identification`}),` — generates a deterministic SSR-safe fallback identifier via `,c.jsx(n.code,{children:`getElementId()`}),`, respects custom `,c.jsx(n.code,{children:`props.suffixId`}),`, and exposes `,c.jsx(n.code,{children:`describedby`}),` (`,c.jsx(n.code,{children:`id`}),` when active, `,c.jsx(n.code,{children:`''`}),` otherwise) for `,c.jsx(n.code,{children:`aria-describedby`}),` wiring.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Skeleton Integration`}),` — resolves `,c.jsx(n.code,{children:`SkeletonInclude`}),` only when `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` is active, avoiding unnecessary skeleton instantiation during normal rendering.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — accepts plain/reactive objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter callbacks for both `,c.jsx(n.code,{children:`props`}),` and `,c.jsx(n.code,{children:`skeleton`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Escaped Rendering & SSR Isomorphism`}),` — renders `,c.jsx(n.code,{children:`props.suffix`}),` as standard escaped Vue text children with `,c.jsx(n.code,{children:`data-event-type="suffix"`}),` and zero browser API dependencies.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the suffix helper with reactive properties, component naming, optional slots, and optional lazy skeleton resolver.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Readonly<SuffixProps & SkeletonPropsInclude>>`}),` — Component properties (plain/reactive object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(n.code,{children:`__suffix`}),` subclass.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: SuffixSlots`}),` — Optional Vue slots object containing the `,c.jsx(n.code,{children:`suffix`}),` slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`SuffixInclude`}),` — Initialized suffix helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { SuffixInclude } from '@dxtmisha/constructor'

const suffix = new SuffixInclude(
  props,
  new DesignName('d1.field'),
  slots,
  () => skeletonInstance
)
`})}),`
`,c.jsx(n.h3,{id:`static-checks--state-getters`,children:`Static Checks & State Getters`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: Readonly<SuffixProps>, slots?: SuffixSlots): boolean`}),` — Checks whether `,c.jsx(n.code,{children:`props.suffix`}),` (including `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`) or a `,c.jsx(n.code,{children:`#suffix`}),` slot function is present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` when suffix content is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Returns `,c.jsx(n.code,{children:`props.suffixId`}),` or the generated fallback element ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get describedby(): string`}),` — Returns `,c.jsx(n.code,{children:`id`}),` when `,c.jsx(n.code,{children:`is`}),` is `,c.jsx(n.code,{children:`true`}),`, otherwise `,c.jsx(n.code,{children:`''`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Renders the suffix `,c.jsx(n.code,{children:`<div id="..." class="...__suffix" data-event-type="suffix">`}),` VNode containing `,c.jsx(n.code,{children:`props.suffix`}),` and/or `,c.jsx(n.code,{children:`#suffix`}),` slot content (with skeleton classes when active), or returns `,c.jsx(n.code,{children:`[]`}),` when inactive.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Parameters:`}),` None.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Array with the rendered suffix VNode, or an empty array.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = suffix.render()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`suffixprops`,children:`SuffixProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?: string | number`}),` — Suffix text or numeric value (including `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffixId?: string`}),` — Custom identifier for the suffix element.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`suffixslots`,children:`SuffixSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`suffix?(props: any): any`}),` — Named `,c.jsx(n.code,{children:`#suffix`}),` slot for custom suffix markup.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`SuffixInclude`}),` is registered lazily in `,c.jsx(n.code,{children:`Field`}),` and `,c.jsx(n.code,{children:`ListItem`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};