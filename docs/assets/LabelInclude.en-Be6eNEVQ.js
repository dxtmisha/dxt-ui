import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/LabelInclude - Label Rendering Helper`}),`
`,c.jsx(n.h1,{id:`labelinclude-class`,children:`LabelInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LabelInclude`}),` class is a `,c.jsx(n.strong,{children:`Utility Inclusion Class`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` designed to check label availability, resolve stable element identifiers for accessibility bindings (`,c.jsx(n.code,{children:`aria-labelledby`}),`), apply loading skeleton classes, and render the label VNode from props, slots, reactive replacements, and extra children.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Static Presence Predicate`}),` — provides `,c.jsx(n.code,{children:`LabelInclude.is(props, slots)`}),` for lazy instantiation (`,c.jsx(n.code,{children:`canCreate`}),`) in `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` orchestrators without allocating unused instances.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Extensible Generic Props`}),` — supports `,c.jsx(n.code,{children:`Props extends LabelProps & SkeletonPropsInclude`}),` so specialized subclasses (`,c.jsx(n.code,{children:`LabelHighlightInclude`}),`, `,c.jsx(n.code,{children:`LabelNumberInclude`}),`) inherit typed `,c.jsx(n.code,{children:`this.getProps()`}),` without manual casting.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flexible Reactive Inputs`}),` — accepts plain objects, Vue `,c.jsx(n.code,{children:`Ref`}),` objects, or getter functions via `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` for `,c.jsx(n.code,{children:`props`}),`, `,c.jsx(n.code,{children:`skeleton`}),`, and `,c.jsx(n.code,{children:`tag`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-Boundary Preservation`}),` — uses `,c.jsx(n.code,{children:`isFilledOrNumber`}),` so numeric `,c.jsx(n.code,{children:`0`}),` and string `,c.jsx(n.code,{children:`'0'`}),` render as valid labels while empty or whitespace-only strings are omitted.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Slot Modes & Priority Control`}),` — supports standard (`,c.jsx(n.code,{children:`default`}),`) and alternative (`,c.jsx(n.code,{children:`label`}),`) slot names via `,c.jsx(n.code,{children:`alternativeSlots`}),`, plus `,c.jsx(n.code,{children:`ignoreLabelIfSlot`}),` to suppress prop and replacement text when a slot is provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Skeleton & SSR Integration`}),` — lazily queries `,c.jsx(n.code,{children:`skeleton`}),` only when `,c.jsx(n.code,{children:`SkeletonInclude.is(props)`}),` is active and uses isomorphic `,c.jsx(n.code,{children:`getElementId()`}),` fallbacks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`static-predicates`,children:`Static Predicates`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether `,c.jsx(n.code,{children:`props?.label`}),` is filled (including numeric `,c.jsx(n.code,{children:`0`}),`) or a callable `,c.jsx(n.code,{children:`default`}),` / `,c.jsx(n.code,{children:`label`}),` slot function is present in `,c.jsx(n.code,{children:`slots`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the label helper with reactive or getter-based properties, component naming, optional extra classes, slot dictionary, extra VNode callback, reactive replacement text, slot mode flag, skeleton resolver, wrapping tag, and slot priority flag.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<Props>`}),` — Component properties (plain object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(n.code,{children:`__label`}),` subclass.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the rendered label element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelSlots | LabelAlternativeSlots`}),` — Optional Vue slots object containing `,c.jsx(n.code,{children:`default`}),` or `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements appended after slot content.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelReplacing?: Ref<string | number | undefined>`}),` — Reactive reference replacing `,c.jsx(n.code,{children:`props.label`}),` when filled (rendered via `,c.jsx(n.code,{children:`innerHTML`}),`; callers must sanitize untrusted input).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`alternativeSlots?: boolean`}),` — Flag switching slot lookup from `,c.jsx(n.code,{children:`default`}),` to `,c.jsx(n.code,{children:`label`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tag?: RefOrNormalOrFunction<string | undefined>`}),` — Optional HTML tag, `,c.jsx(n.code,{children:`Ref`}),`, or getter for the wrapping element (defaults to `,c.jsx(n.code,{children:`'span'`}),` when omitted or blank).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ignoreLabelIfSlot?: boolean`}),` — Flag suppressing `,c.jsx(n.code,{children:`props.label`}),` and `,c.jsx(n.code,{children:`labelReplacing`}),` when the active slot is present.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`LabelInclude<Props>`}),` — Initialized label helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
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
`,c.jsx(n.h3,{id:`public-properties`,children:`Public Properties`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Returns `,c.jsx(n.code,{children:`this.getProps().labelId`}),` or falls back to the per-instance `,c.jsx(n.code,{children:`elementIdDefault`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Returns `,c.jsx(n.code,{children:`true`}),` if the active slot function exists, `,c.jsx(n.code,{children:`props.label`}),` is filled (including `,c.jsx(n.code,{children:`0`}),`), or `,c.jsx(n.code,{children:`labelReplacing?.value`}),` is filled.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`rendering`,children:`Rendering`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Checks `,c.jsx(n.code,{children:`this.is`}),`, collects children from `,c.jsx(n.code,{children:`props.label`}),`, `,c.jsx(n.code,{children:`labelReplacing`}),`, active slot, `,c.jsx(n.code,{children:`elementsExtra`}),`, and `,c.jsx(n.code,{children:`slotsChildren`}),`, and renders the wrapping VNode if any children exist.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: VNodeArrayChildren`}),` — Additional child nodes appended at the end of the label element.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: ConstrBind = {}`}),` — Additional HTML attributes or event listeners merged via Vue `,c.jsx(n.code,{children:`mergeProps`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Array containing the rendered label VNode, or `,c.jsx(n.code,{children:`[]`}),` when inactive or empty.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = label.render(undefined, { 'data-testid': 'button-label' })
`})}),`
`,c.jsx(n.h3,{id:`constructor-item`,children:`Constructor Item`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getConstrItem(props, naming, slots?, skeleton?)`}),` — Returns the `,c.jsx(n.code,{children:`constructorItems`}),` entry that creates `,c.jsx(n.code,{children:`LabelInclude`}),` only when there is a label or its slot.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`labelprops`,children:`LabelProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Label text or numeric value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Custom identifier for the rendered label element.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelslots--labelalternativeslots`,children:`LabelSlots & LabelAlternativeSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (`,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?(props: any): any`}),` — Alternative named slot used when `,c.jsx(n.code,{children:`alternativeSlots`}),` is `,c.jsx(n.code,{children:`true`}),` (`,c.jsx(n.code,{children:`LabelAlternativeSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelInclude`}),` pairs with `,c.jsx(n.code,{children:`DesignLogicAbstract`}),` lazy dependency instantiation (`,c.jsx(n.code,{children:`canCreate`}),` + `,c.jsx(n.code,{children:`callInstance`}),`) and `,c.jsx(n.code,{children:`AriaStaticInclude.labelledby`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};