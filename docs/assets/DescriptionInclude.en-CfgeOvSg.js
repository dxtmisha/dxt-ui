import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/DescriptionInclude - Description Rendering Helper`}),`
`,c.jsx(t.h1,{id:`descriptioninclude-class`,children:`DescriptionInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`DescriptionInclude`}),` class is a `,c.jsx(t.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to check description availability, resolve stable element identifiers for accessibility bindings (`,c.jsx(t.code,{children:`aria-describedby`}),`), apply loading skeleton classes, and render the description VNode from props, slots, and extra children.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Presence Predicate`}),` — provides `,c.jsx(t.code,{children:`DescriptionInclude.is(props, slots)`}),` for lazy instantiation (`,c.jsx(t.code,{children:`canCreate`}),`) in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Reactive Inputs`}),` — accepts plain objects, Vue `,c.jsx(t.code,{children:`Ref`}),` objects, or getter functions via `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),`, as well as a reactive `,c.jsx(t.code,{children:`RefOrNormal<string | undefined>`}),` HTML tag.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Boundary Preservation`}),` — uses `,c.jsx(t.code,{children:`isFilledOrNumber`}),` so numeric `,c.jsx(t.code,{children:`0`}),` and string `,c.jsx(t.code,{children:`'0'`}),` render as valid descriptions while empty or whitespace-only strings are omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Deterministic Identifier Fallback`}),` — resolves `,c.jsx(t.code,{children:`props.descriptionId`}),` or falls back to a per-instance `,c.jsx(t.code,{children:`getElementId()`}),` identifier for SSR-safe `,c.jsx(t.code,{children:`aria-describedby`}),` associations.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Skeleton Integration`}),` — lazily queries the optional `,c.jsx(t.code,{children:`skeleton`}),` callback only when `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR Isomorphism`}),` — relies strictly on pure property resolution, Vue `,c.jsx(t.code,{children:`mergeProps`}),`/`,c.jsx(t.code,{children:`unref`}),`, and `,c.jsx(t.code,{children:`getElementId()`}),` with zero direct browser global access.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: DescriptionProps, slots?: DescriptionSlots): boolean`}),` — Checks whether `,c.jsx(t.code,{children:`props?.description`}),` is filled (including numeric `,c.jsx(t.code,{children:`0`}),`) or `,c.jsx(t.code,{children:`'description'`}),` is present in `,c.jsx(t.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the description helper with reactive or getter-based properties, component naming, optional slot dictionary, optional skeleton resolver, and optional wrapping tag.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<DescriptionProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(t.code,{children:`__description`}),` subclass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: DescriptionSlots`}),` — Optional Vue slots object containing the `,c.jsx(t.code,{children:`description`}),` slot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — Optional callback returning a `,c.jsx(t.code,{children:`SkeletonInclude`}),` instance for loading state classes.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — Optional HTML tag or `,c.jsx(t.code,{children:`Ref`}),` for the wrapping element (defaults to `,c.jsx(t.code,{children:`'div'`}),` when omitted or blank).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`DescriptionInclude`}),` — Initialized description helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { DescriptionInclude } from '@dxtmisha/constructor'

const description = new DescriptionInclude(
  props,
  new DesignName('d1.alert'),
  slots,
  () => skeletonInstance,
  toRef(props, 'tag')
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Returns `,c.jsx(t.code,{children:`this.getProps().descriptionId`}),` or falls back to the generated `,c.jsx(t.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`DescriptionInclude.is(this.getProps(), this.slots)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Checks `,c.jsx(t.code,{children:`this.is`}),`, collects content from `,c.jsx(t.code,{children:`props.description`}),`, `,c.jsx(t.code,{children:`slots.description`}),`, and `,c.jsx(t.code,{children:`slotsChildren`}),`, and renders the wrapping VNode if any children exist.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Additional child nodes appended after the description prop and slot content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrBind = {}`}),` — Additional HTML attributes or event listeners merged via Vue `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Array containing the rendered description VNode, or `,c.jsx(t.code,{children:`[]`}),` when inactive or empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = description.render(undefined, { 'aria-live': 'polite' })
`})}),`
`,c.jsx(t.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(t.code,{children:`constructorItems`}),` entry that creates `,c.jsx(t.code,{children:`DescriptionInclude`}),` only when the component needs it.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`descriptionprops`,children:`DescriptionProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?: string | number`}),` — Description text or numeric value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`descriptionId?: string`}),` — Custom identifier for the rendered description element.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`descriptionslots`,children:`DescriptionSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`description?(props: any): any`}),` — Named slot for custom description markup.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DescriptionInclude`}),` is designed to pair with `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` lazy dependency instantiation (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`) and `,c.jsx(t.code,{children:`AriaStaticInclude.describedby`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, DescriptionInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    description: {
      item: DescriptionInclude,
      canCreate: () => DescriptionInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        this.slots,
        () => this.callInstance('skeleton', item => item),
        toRef(this.props, 'tag')
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.describedby(
        this.callInstance('description', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};