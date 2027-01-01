import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/PaginationInclude - Client-Side List Pagination Helper`}),`
`,c.jsx(t.h1,{id:`paginationinclude-class`,children:`PaginationInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`PaginationInclude<T = unknown>`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` encapsulates reactive client-side pagination logic — computing integer row limits, total pages (`,c.jsx(t.code,{children:`max`}),`), clamped current page (`,c.jsx(t.code,{children:`page`}),`), and a memoized sliced list (`,c.jsx(t.code,{children:`list`}),`) from either `,c.jsx(t.code,{children:`props.list`}),` or a chained `,c.jsx(t.code,{children:`targetList`}),` provider.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pipeline-Ready `,c.jsx(t.code,{children:`targetList`}),` Chaining`]}),` — accepts a static array or a reactive callback (e.g., `,c.jsx(t.code,{children:`() => sort.getList()`}),` or `,c.jsx(t.code,{children:`() => search.list`}),`), preserving empty filtered arrays (`,c.jsx(t.code,{children:`[]`}),`) instead of falling back to unfiltered `,c.jsx(t.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Memoized Slice Reference Stability`}),` — caches the paginated slice inside a Vue `,c.jsx(t.code,{children:`computed`}),` (`,c.jsx(t.code,{children:`listComputed`}),`), preventing redundant `,c.jsx(t.code,{children:`.slice()`}),` allocations and ensuring stable array references across repeated reads when inputs do not change.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Safe Integer Boundary Clamping`}),` — parses string or numeric `,c.jsx(t.code,{children:`page`}),` and `,c.jsx(t.code,{children:`rows`}),` with `,c.jsx(t.code,{children:`toNumberPositive`}),` and floors fractional values via `,c.jsx(t.code,{children:`Math.floor`}),`, clamping `,c.jsx(t.code,{children:`page`}),` to `,c.jsx(t.code,{children:`[1, max]`}),` and disabling slicing cleanly when `,c.jsx(t.code,{children:`rows`}),` is `,c.jsx(t.code,{children:`0`}),`, negative, `,c.jsx(t.code,{children:`NaN`}),`, or `,c.jsx(t.code,{children:`Infinity`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Flexible `,c.jsx(t.code,{children:`RefOrNormalOrFunction`}),` Props`]}),` — accepts plain/reactive objects, Vue `,c.jsx(t.code,{children:`Ref`}),`, or getter functions without breaking existing callers.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Mutation & SSR Isomorphism`}),` — never mutates the caller's source array and executes deterministically in server-side rendering without browser globals.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes reactive pagination state bound to `,c.jsx(t.code,{children:`props`}),` and an optional `,c.jsx(t.code,{children:`targetList`}),` override.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: RefOrNormalOrFunction<Readonly<PaginationPropsInclude<T>>>`}),` — Pagination properties (plain/reactive object, `,c.jsx(t.code,{children:`Ref`}),`, or getter function).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: T[] | (() => T[] | undefined)`}),` — Optional overriding list array or reactive getter (e.g., filtered/sorted output).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`PaginationInclude<T>`}),` — Initialized pagination helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { PaginationInclude } from '@dxtmisha/constructor'

const pagination = new PaginationInclude(
  props,
  () => sort.getList()
)
`})}),`
`,c.jsx(t.h3,{id:`reactive-getters`,children:`Reactive Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get list(): T[]`}),` — Returns the memoized paginated slice for the current `,c.jsx(t.code,{children:`page`}),` and `,c.jsx(t.code,{children:`rows`}),`, or the full source list when `,c.jsx(t.code,{children:`rows === 0`}),` or `,c.jsx(t.code,{children:`sourceList.length <= rows`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get max(): number`}),` — Returns the total number of available pages (`,c.jsx(t.code,{children:`Math.ceil(sourceList.length / rows)`}),` when `,c.jsx(t.code,{children:`rows > 0`}),` and list is non-empty; otherwise `,c.jsx(t.code,{children:`1`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get page(): number`}),` — Returns the current integer page number clamped between `,c.jsx(t.code,{children:`1`}),` and `,c.jsx(t.code,{children:`max`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get rows(): number`}),` — Returns the integer number of rows per page, or `,c.jsx(t.code,{children:`0`}),` when pagination is disabled.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`paginationpropsinclude`,children:`PaginationPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Input items array used when `,c.jsx(t.code,{children:`targetList`}),` is omitted or returns `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`page?: number | string`}),` — Requested 1-based page number (defaults to `,c.jsx(t.code,{children:`1`}),`, floored and clamped to `,c.jsx(t.code,{children:`[1, max]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`rows?: number | string`}),` — Requested number of items per page (`,c.jsx(t.code,{children:`0`}),` or non-positive values display the full list).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PaginationInclude`}),` is chained at the end of the reactive data pipeline in `,c.jsx(t.code,{children:`Table`}),` (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract, isFilled } from '@dxtmisha/functional'
import { PaginationInclude, type TableRowItem } from '@dxtmisha/constructor'

export class CustomTable extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    pagination: {
      item: PaginationInclude,
      canCreate: () => isFilled(this.props.list),
      parameters: () => [
        this.props,
        () => this.i('sort').getList()
      ]
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};