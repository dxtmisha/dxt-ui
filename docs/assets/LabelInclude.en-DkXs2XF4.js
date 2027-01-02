import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/LabelInclude - Label Rendering Helper`}),`
`,c.jsx(t.h1,{id:`labelinclude-class`,children:`LabelInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`LabelInclude`}),` class is a `,c.jsx(t.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` designed to check label availability, resolve stable element identifiers for accessibility bindings (`,c.jsx(t.code,{children:`aria-labelledby`}),`), apply loading skeleton classes, and render the label VNode from props, slots, reactive replacements, and extra children.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Static Presence Predicate`}),` — provides `,c.jsx(t.code,{children:`LabelInclude.is(props, slots)`}),` for lazy instantiation (`,c.jsx(t.code,{children:`canCreate`}),`) in `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Extensible Generic Props`}),` — supports `,c.jsx(t.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),` so specialized subclasses (`,c.jsx(t.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(t.code,{children:`LabelNumberInclude`}),`) inherit typed `,c.jsx(t.code,{children:`this.getProps()`}),` without manual casting.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Reactive Inputs`}),` — accepts plain objects, Vue `,c.jsx(t.code,{children:`Ref`}),` objects, or getter functions via `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` for `,c.jsx(t.code,{children:`props`}),`, `,c.jsx(t.code,{children:`skeleton`}),`, and `,c.jsx(t.code,{children:`tag`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-Boundary Preservation`}),` — uses `,c.jsx(t.code,{children:`isFilledOrNumber`}),` so numeric `,c.jsx(t.code,{children:`0`}),` and string `,c.jsx(t.code,{children:`'0'`}),` render as valid labels while empty or whitespace-only strings are omitted.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Slot Modes & Priority Control`}),` — supports standard (`,c.jsx(t.code,{children:`default`}),`) and alternative (`,c.jsx(t.code,{children:`label`}),`) slot names via `,c.jsx(t.code,{children:`alternativeSlots`}),`, plus `,c.jsx(t.code,{children:`ignoreLabelIfSlot`}),` to suppress prop and replacement text when a slot is provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Skeleton & SSR Integration`}),` — lazily queries `,c.jsx(t.code,{children:`skeleton`}),` only when `,c.jsx(t.code,{children:`SkeletonInclude.is(props)`}),` is active and uses isomorphic `,c.jsx(t.code,{children:`getElementId()`}),` fallbacks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether `,c.jsx(t.code,{children:`props?.label`}),` is filled (including numeric `,c.jsx(t.code,{children:`0`}),`) or a callable `,c.jsx(t.code,{children:`default`}),` / `,c.jsx(t.code,{children:`label`}),` slot function is present in `,c.jsx(t.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Initializes the label helper with reactive or getter-based properties, component naming, optional extra classes, slot dictionary, extra VNode callback, reactive replacement text, slot mode flag, skeleton resolver, wrapping tag, and slot priority flag.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Component properties (plain object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(t.code,{children:`__label`}),` subclass.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the rendered label element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Optional Vue slots object containing `,c.jsx(t.code,{children:`default`}),` or `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements appended after slot content.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Reactive reference replacing `,c.jsx(t.code,{children:`props.label`}),` when filled (rendered via `,c.jsx(t.code,{children:`innerHTML`}),`; callers must sanitize untrusted input).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`alternativeSlots?: boolean`}),` — Flag switching slot lookup from `,c.jsx(t.code,{children:`default`}),` to `,c.jsx(t.code,{children:`label`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Optional HTML tag, `,c.jsx(t.code,{children:`Ref`}),`, or getter for the wrapping element (defaults to `,c.jsx(t.code,{children:`'span'`}),` when omitted or blank).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Flag suppressing `,c.jsx(t.code,{children:`props.label`}),` and `,c.jsx(t.code,{children:`labelReplacing`}),` when the active slot is present.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`LabelInclude<Props>`}),` — Initialized label helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelInclude } from '@dxtmisha/constructor'

const label = new LabelInclude(
  props,
  new DesignName('d1.button'),
  undefined,
  slots,
  undefined,
  undefined,
  false,
  () => skeletonInstance,
  () => props.tag
)
`})}),`
`,c.jsx(t.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get id(): string`}),` — Returns `,c.jsx(t.code,{children:`this.getProps().labelId`}),` or falls back to the per-instance `,c.jsx(t.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` if the active slot function exists, `,c.jsx(t.code,{children:`props.label`}),` is filled (including `,c.jsx(t.code,{children:`0`}),`), or `,c.jsx(t.code,{children:`labelReplacing?.value`}),` is filled.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Checks `,c.jsx(t.code,{children:`this.is`}),`, collects children from `,c.jsx(t.code,{children:`props.label`}),`, `,c.jsx(t.code,{children:`labelReplacing`}),`, active slot, `,c.jsx(t.code,{children:`elementsExtra`}),`, and `,c.jsx(t.code,{children:`slotsChildren`}),`, and renders the wrapping VNode if any children exist.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Additional child nodes appended at the end of the label element.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: ConstrBind = {}`}),` — Additional HTML attributes or event listeners merged via Vue `,c.jsx(t.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Array containing the rendered label VNode, or `,c.jsx(t.code,{children:`[]`}),` when inactive or empty.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(t.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Returns the `,c.jsx(t.code,{children:`constructorItems`}),` entry that creates `,c.jsx(t.code,{children:`LabelInclude`}),` only when there is a label or its slot.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?: NumberOrString`}),` — Label text or numeric value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`labelId?: string`}),` — Custom identifier for the rendered label element.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`labelslots--labelalternativeslots`,children:`LabelSlots & LabelAlternativeSlots`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (`,c.jsx(t.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`label?(props: any): any`}),` — Alternative named slot used when `,c.jsx(t.code,{children:`alternativeSlots`}),` is `,c.jsx(t.code,{children:`true`}),` (`,c.jsx(t.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`LabelInclude`}),` pairs with `,c.jsx(t.code,{children:`DesignLogicAbstract`}),` lazy dependency instantiation (`,c.jsx(t.code,{children:`canCreate`}),` + `,c.jsx(t.code,{children:`callInstance`}),`) and `,c.jsx(t.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { AriaStaticInclude, LabelInclude } from '@dxtmisha/constructor'

export class CustomBlock extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelInclude,
      canCreate: () => LabelInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots,
        undefined,
        undefined,
        undefined,
        () => this.callInstance('skeleton', item => item),
        () => this.props.tag
      ]
    }
  }

  get aria() {
    return {
      ...AriaStaticInclude.labelledby(
        this.callInstance('label', item => (item.is ? item.id : undefined))
      )
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};