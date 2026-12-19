import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/1. UI/Classes/TextInclude - Component Text & Localization Helper`}),`
`,c.jsx(n.h1,{id:`textinclude-class`,children:`TextInclude Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`TextInclude`}),` class in `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` resolves localized UI texts for components by prioritizing local component props (plain/reactive objects, `,c.jsx(n.code,{children:`Ref`}),`, or getter functions) and falling back to a request-isolated global `,c.jsx(n.code,{children:`TextIncludeInstance`}),` registry stored in `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Component Text System`}),` — exposes 44 typed getters (`,c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),`, etc.) backed by `,c.jsx(n.code,{children:`text*`}),` component props and global defaults.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Request-Isolated SSR Storage`}),` — delegates global state to `,c.jsx(n.code,{children:`TextIncludeInstance`}),` via `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`__ui:text-include-instance__`}),`), preventing cross-request localization leaks in SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Flexible `,c.jsx(n.code,{children:`RefOrNormalOrFunction`}),` Props`]}),` — accepts plain/reactive props objects, Vue `,c.jsx(n.code,{children:`Ref`}),`, or getter functions, plus dynamic `,c.jsx(n.code,{children:`() => string`}),` text values.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cached Own-Property Lookup`}),` — lazily caches per-property resolver closures inside `,c.jsx(n.code,{children:`this.texts`}),` using own-property checks (`,c.jsx(n.code,{children:`hasKey`}),`), preventing prototype-chain collisions.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Initializes the text helper with optional component text properties.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: RefOrNormalOrFunction<Readonly<TextAllPropsInclude> | undefined>`}),` — Component properties object, `,c.jsx(n.code,{children:`Ref`}),`, or getter function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`TextInclude`}),` — Initialized text helper instance.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextInclude } from '@dxtmisha/constructor'

const text = new TextInclude(props)
const cancelLabel = text.cancel
`})}),`
`,c.jsx(n.h3,{id:`static-registry-management`,children:`Static Registry Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get list(): ShallowRef<TextList>`}),` — Returns the reactive `,c.jsx(n.code,{children:`ShallowRef<TextList>`}),` of the current request's `,c.jsx(n.code,{children:`TextIncludeInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getObject(): TextIncludeInstance`}),` — Returns the request-isolated `,c.jsx(n.code,{children:`TextIncludeInstance`}),` from `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static initText(texts?: Readonly<Partial<TextList>>): void`}),` — Merges partial global text overrides non-destructively into the active request's registry.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`dynamic-resolution`,children:`Dynamic Resolution`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Resolves a text value by its `,c.jsx(n.code,{children:`text*`}),` prop key (e.g., `,c.jsx(n.code,{children:`'textCancel'`}),`, `,c.jsx(n.code,{children:`'textLoading'`}),`), prioritizing the local prop value and falling back to the global registry.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: keyof TextAllPropsInclude`}),` — Component text property name (`,c.jsx(n.code,{children:`textActions`}),`, `,c.jsx(n.code,{children:`textCancel`}),`, etc.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Resolved text string or `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = text.get('textCancel')
`})}),`
`,c.jsx(n.h3,{id:`standard-text-getters`,children:`Standard Text Getters`}),`
`,c.jsxs(n.p,{children:[`All 44 standard text properties are exposed as readonly getters mapping `,c.jsx(n.code,{children:`text<Name>`}),` to `,c.jsx(n.code,{children:`<name>`}),` in alphabetical order:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`am`}),`, `,c.jsx(n.code,{children:`breadcrumb`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`change`}),`, `,c.jsx(n.code,{children:`characterLimit`}),`, `,c.jsx(n.code,{children:`characterRemaining`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`copiedClipboard`}),`, `,c.jsx(n.code,{children:`crop`}),`, `,c.jsx(n.code,{children:`decrement`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`deleteConfirm`}),`, `,c.jsx(n.code,{children:`dropzone`}),`, `,c.jsx(n.code,{children:`edit`}),`, `,c.jsx(n.code,{children:`entriesMatch`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`first`}),`, `,c.jsx(n.code,{children:`hide`}),`, `,c.jsx(n.code,{children:`increment`}),`, `,c.jsx(n.code,{children:`info`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`last`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`loadingFile`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`more`}),`, `,c.jsx(n.code,{children:`morePrev`}),`, `,c.jsx(n.code,{children:`next`}),`, `,c.jsx(n.code,{children:`notFound`}),`, `,c.jsx(n.code,{children:`notifications`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`pagination`}),`, `,c.jsx(n.code,{children:`pm`}),`, `,c.jsx(n.code,{children:`previous`}),`, `,c.jsx(n.code,{children:`retry`}),`, `,c.jsx(n.code,{children:`rowsPerPage`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`show`}),`, `,c.jsx(n.code,{children:`slide`}),`, `,c.jsx(n.code,{children:`symbol`}),`, `,c.jsx(n.code,{children:`uploadSuccess`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(n.p,{children:[`Constructors register `,c.jsx(n.code,{children:`TextInclude`}),` via `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` instead of calling `,c.jsx(n.code,{children:`useTranslate`}),` directly:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TextInclude } from '@dxtmisha/constructor'

export class CustomComponent extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};