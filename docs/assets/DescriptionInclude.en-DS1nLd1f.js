import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/DescriptionInclude - Description Rendering Helper`}),`
`,c.jsx(n.h1,{id:`descriptioninclude-class`,children:`DescriptionInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`DescriptionInclude`}),` class is a `,c.jsx(n.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to check description availability, resolve stable element identifiers for accessibility bindings (`,c.jsx(n.code,{children:`aria-describedby`}),`), apply loading skeleton classes, and render the description VNode from props, slots, and extra children.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Presence Predicate`}),` — provides `,c.jsx(n.code,{children:`DescriptionInclude.is(props, slots)`}),` for lazy instantiation (`,c.jsx(n.code,{children:`canCreate`}),`) in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Reactive Inputs`}),` — accepts plain objects, Vue `,c.jsx(n.code,{children:`Ref`}),` objects, or getter functions via `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),`, as well as a reactive `,c.jsx(n.code,{children:`RefOrNormal<string | undefined>`}),` HTML tag.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Boundary Preservation`}),` — uses `,c.jsx(n.code,{children:`isFilledOrNumber`}),` so numeric `,c.jsx(n.code,{children:`0`}),` and string `,c.jsx(n.code,{children:`'0'`}),` render as valid descriptions while empty or whitespace-only strings are omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Deterministic Identifier Fallback`}),` — resolves `,c.jsx(n.code,{children:`props.descriptionId`}),` or falls back to a per-instance `,c.jsx(n.code,{children:`getElementId()`}),` identifier for SSR-safe `,c.jsx(n.code,{children:`aria-describedby`}),` associations.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Skeleton Integration`}),` — lazily queries the optional `,c.jsx(n.code,{children:`skeleton`}),` callback only when `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` is active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR Isomorphism`}),` — relies strictly on pure property resolution, Vue `,c.jsx(n.code,{children:`mergeProps`}),`/`,c.jsx(n.code,{children:`unref`}),`, and `,c.jsx(n.code,{children:`getElementId()`}),` with zero direct browser global access.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: DescriptionProps, slots?: DescriptionSlots): boolean`}),` — Checks whether `,c.jsx(n.code,{children:`props?.description`}),` is filled (including numeric `,c.jsx(n.code,{children:`0`}),`) or `,c.jsx(n.code,{children:`'description'`}),` is present in `,c.jsx(n.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the description helper with reactive or getter-based properties, component naming, optional slot dictionary, optional skeleton resolver, and optional wrapping tag.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<DescriptionProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(n.code,{children:`__description`}),` subclass.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: DescriptionSlots`}),` — Optional Vue slots object containing the `,c.jsx(n.code,{children:`description`}),` slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: () => SkeletonInclude | undefined`}),` — Optional callback returning a `,c.jsx(n.code,{children:`SkeletonInclude`}),` instance for loading state classes.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormal<string | undefined>`}),` — Optional HTML tag or `,c.jsx(n.code,{children:`Ref`}),` for the wrapping element (defaults to `,c.jsx(n.code,{children:`'div'`}),` when omitted or blank).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`DescriptionInclude`}),` — Initialized description helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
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
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Returns `,c.jsx(n.code,{children:`this.getProps().descriptionId`}),` or falls back to the generated `,c.jsx(n.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`DescriptionInclude.is(this.getProps(), this.slots)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Checks `,c.jsx(n.code,{children:`this.is`}),`, collects content from `,c.jsx(n.code,{children:`props.description`}),`, `,c.jsx(n.code,{children:`slots.description`}),`, and `,c.jsx(n.code,{children:`slotsChildren`}),`, and renders the wrapping VNode if any children exist.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Additional child nodes appended after the description prop and slot content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Additional HTML attributes or event listeners merged via Vue `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Array containing the rendered description VNode, or `,c.jsx(n.code,{children:`[]`}),` when inactive or empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = description.render(undefined, { 'aria-live': 'polite' })
`})}),`
`,c.jsx(n.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, ...)`}),` — Returns the `,c.jsx(n.code,{children:`constructorItems`}),` entry that creates `,c.jsx(n.code,{children:`DescriptionInclude`}),` only when the component needs it.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`descriptionprops`,children:`DescriptionProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: string | number`}),` — Description text or numeric value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`descriptionId?: string`}),` — Custom identifier for the rendered description element.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`descriptionslots`,children:`DescriptionSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?(props: any): any`}),` — Named slot for custom description markup.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DescriptionInclude`}),` is designed to pair with `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` lazy dependency instantiation (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) and `,c.jsx(n.code,{children:`AriaStaticInclude.describedby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { toRef } from 'vue'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};