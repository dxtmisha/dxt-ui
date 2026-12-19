import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/LabelNumberInclude - Numeric Label Formatting & Capping Helper`}),`
`,c.jsx(n.h1,{id:`labelnumberinclude-class`,children:`LabelNumberInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LabelNumberInclude`}),` class extends `,c.jsx(n.code,{children:`LabelInclude`}),` in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` to convert, cap (`,c.jsx(n.code,{children:`labelMax`}),`), and optionally locale-format numeric labels while preserving full plain-text fallback for non-numeric values.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Inherits Full `,c.jsx(n.code,{children:`LabelInclude`}),` Capabilities`]}),` — retains static presence checks (`,c.jsx(n.code,{children:`is`}),`), stable `,c.jsx(n.code,{children:`id`}),`, slot rendering, extra VNode elements, lazy `,c.jsx(n.code,{children:`skeleton`}),` integration, and SSR isomorphism.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Maximum Threshold Capping`}),` — converts finite numbers and numeric strings (including `,c.jsx(n.code,{children:`0`}),` and `,c.jsx(n.code,{children:`'0'`}),`) through `,c.jsx(n.code,{children:`toNumberByMax`}),`, capping values exceeding `,c.jsx(n.code,{children:`labelMax`}),` with a `,c.jsx(n.code,{children:`+`}),` suffix (e.g., `,c.jsx(n.code,{children:`99+`}),`, `,c.jsx(n.code,{children:`0+`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Locale-Aware Formatting with Lazy `,c.jsx(n.code,{children:`GeoRef`})]}),` — applies localized number formatting via `,c.jsx(n.code,{children:`GeoIntl`}),` when `,c.jsx(n.code,{children:`formatting`}),` is enabled, falling back to the reactive `,c.jsx(n.code,{children:`GeoRef.getLanguage()`}),` locale without querying `,c.jsx(n.code,{children:`GeoRef`}),` when formatting is disabled.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Safe Non-Numeric Fallback`}),` — bypasses `,c.jsx(n.code,{children:`toNumberByMax`}),` for non-numeric labels (including non-finite values and arbitrary text), letting `,c.jsx(n.code,{children:`LabelInclude`}),` render them safely as standard escaped Vue text nodes.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Reactive `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Support`]}),` — resolves plain objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter functions seamlessly via inherited `,c.jsx(n.code,{children:`LabelInclude<LabelNumberProps & SkeletonPropsInclude>`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Initializes the numeric label helper and wires a reactive `,c.jsx(n.code,{children:`computed(() => this.getNumber())`}),` replacement ref into the parent `,c.jsx(n.code,{children:`LabelInclude`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props: RefOrNormalOrFunction<LabelNumberProps & SkeletonPropsInclude>`}),` — Component properties (plain object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`naming: DesignName`}),` — Component naming helper used to resolve the `,c.jsx(n.code,{children:`__label`}),` subclass.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`classesExtra?: ConstrClass`}),` — Additional CSS classes applied to the label wrapper.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slots?: LabelNumberSlots`}),` — Optional Vue slots object containing the `,c.jsx(n.code,{children:`default`}),` slot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`elementsExtra?: () => VNode[]`}),` — Optional callback returning extra VNode elements.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`skeleton?: RefOrNormalOrFunction<SkeletonInclude | undefined>`}),` — Optional loading skeleton include or resolver.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`LabelNumberInclude`}),` — Initialized numeric label helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignName } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

const label = new LabelNumberInclude(
  props,
  new DesignName('d1.badge'),
  undefined,
  slots,
  undefined,
  () => skeletonInstance
)
`})}),`
`,c.jsxs(n.h3,{id:`inherited-api-labelinclude`,children:[`Inherited API (`,c.jsx(n.code,{children:`LabelInclude`}),`)`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static is(props?: LabelProps, slots?: LabelSlots | LabelAlternativeSlots): boolean`}),` — Checks whether label or slot content is present.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get is(): boolean`}),` — Checks active label visibility.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get id(): string`}),` — Returns `,c.jsx(n.code,{children:`props.labelId`}),` or the generated fallback ID.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`render(slotsChildren?: VNodeArrayChildren, props?: ConstrBind): VNode[]`}),` — Renders the label wrapper containing the capped/formatted number or plain fallback text.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`labelnumberprops`,children:`LabelNumberProps`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`label?: NumberOrString`}),` — Label text or numeric value (inherited from `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelId?: string`}),` — Custom identifier for the label element (inherited from `,c.jsx(n.code,{children:`LabelProps`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`labelMax?: NumberOrString`}),` — Maximum numeric threshold above which the label renders as `,c.jsx(n.code,{children:`<labelMax>+`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`formatting?: boolean`}),` — Enables locale-aware number formatting via `,c.jsx(n.code,{children:`GeoIntl`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`language?: string`}),` — Explicit locale/language code for formatting (falls back to `,c.jsx(n.code,{children:`GeoRef.getLanguage().value`}),` when `,c.jsx(n.code,{children:`formatting`}),` is enabled).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`labelnumberslots`,children:`LabelNumberSlots`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`default?(props: any): any`}),` — Default slot for custom label markup (extends `,c.jsx(n.code,{children:`LabelSlots`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`LabelNumberInclude`}),` is integrated into `,c.jsx(n.code,{children:`Badge`}),` to render numeric counters with overflow capping (`,c.jsx(n.code,{children:`99+`}),`) alongside icon and auto-hide logic:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { LabelNumberInclude } from '@dxtmisha/constructor'

export class CustomBadge extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    label: {
      item: LabelNumberInclude,
      canCreate: () => LabelNumberInclude.is(this.props, this.slots),
      parameters: () => [
        this.props,
        this.naming,
        undefined,
        this.slots
      ]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};