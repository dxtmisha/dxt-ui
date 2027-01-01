import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/1. UI/Classes/SortInclude - Reactive Multi-Column List Sorting Helper`}),`
`,c.jsx(t.h1,{id:`sortinclude-class`,children:`SortInclude Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SortInclude<T = unknown>`}),` class in `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` wraps `,c.jsx(t.code,{children:`sortList`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional`}),` inside Vue `,c.jsx(t.code,{children:`computed`}),` properties to provide reactive single- and multi-column sorting with prefix notation (`,c.jsx(t.code,{children:`-column`}),` / `,c.jsx(t.code,{children:`+column`}),`), object direction maps, nested property paths, custom comparators, and priority constructor overrides.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flexible Multi-Column Specifications`}),` — supports a single column key (`,c.jsx(t.code,{children:`'age'`}),`), prefix notation (`,c.jsx(t.code,{children:`'-age'`}),`, `,c.jsx(t.code,{children:`'+name'`}),`), arrays or `,c.jsx(t.code,{children:`readonly`}),` tuples (`,c.jsx(t.code,{children:`['-category', '+name'] as const`}),`), and direction maps (`,c.jsx(t.code,{children:`{ category: 'asc', age: 'desc' }`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Priority Constructor Overrides`}),` — constructor `,c.jsx(t.code,{children:`sort`}),` and `,c.jsx(t.code,{children:`sortDir`}),` parameters (plain values, `,c.jsx(t.code,{children:`Ref`}),`, `,c.jsx(t.code,{children:`ComputedRef`}),`, or getter callbacks) take priority over `,c.jsx(t.code,{children:`props.sort`}),` and `,c.jsx(t.code,{children:`props.sortDir`}),`, while an explicit empty string `,c.jsx(t.code,{children:`''`}),` clears active sorting without snapping back to `,c.jsx(t.code,{children:`props.sort`}),` (enabling 3-state `,c.jsx(t.code,{children:`asc -> desc -> none`}),` cycles).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Pipeline-Ready `,c.jsx(t.code,{children:`targetList`}),` Chaining`]}),` — accepts a static array, reactive `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),`, or getter callback (e.g., `,c.jsx(t.code,{children:`() => search.list`}),`), preserving empty filtered arrays (`,c.jsx(t.code,{children:`[]`}),`) instead of falling back to unfiltered `,c.jsx(t.code,{children:`props.list`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Memoized Reference Stability & Non-Mutation`}),` — caches both normalized `,c.jsx(t.code,{children:`columns`}),` and `,c.jsx(t.code,{children:`sortedList`}),` in Vue `,c.jsx(t.code,{children:`computed`}),` properties; never mutates the caller's source array.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Natural & SSR-Safe Sorting`}),` — delegates comparison to `,c.jsx(t.code,{children:`sortList`}),` (`,c.jsx(t.code,{children:`Intl.Collator`}),` natural sorting, numeric/boolean/Date handling, nullish-last ordering, and prototype-pollution path protection) with deterministic SSR execution and zero browser globals.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`properties`,children:`Properties`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly columns: ComputedRef<SortColumnItem[]>`}),` — Normalized list of active `,c.jsx(t.code,{children:`{ column, dir }`}),` sorting specifications.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly sortedList: ComputedRef<T[]>`}),` — Cached sorted (or shallow-copied original) list of items.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Initializes reactive sorting state over `,c.jsx(t.code,{children:`targetList`}),` (or `,c.jsx(t.code,{children:`props.list`}),`), resolving active columns and direction from priority constructor arguments or component `,c.jsx(t.code,{children:`props`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<SortPropsInclude<T>>`}),` — Component sort properties (`,c.jsx(t.code,{children:`list`}),`, `,c.jsx(t.code,{children:`sort`}),`, `,c.jsx(t.code,{children:`sortDir`}),`, `,c.jsx(t.code,{children:`sortFunction`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`targetList?: SortIncludeList<T>`}),` — Optional overriding list array, reactive `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),`, or getter callback returning the source list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortIncludeSort`}),` — Optional priority target column(s), reactive `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),`, or getter callback overriding `,c.jsx(t.code,{children:`props.sort`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortIncludeSortDir`}),` — Optional priority sort direction (`,c.jsx(t.code,{children:`'asc' | 'desc'`}),`), reactive `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),`, or getter callback overriding `,c.jsx(t.code,{children:`props.sortDir`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),` `,c.jsx(t.code,{children:`SortInclude<T>`}),` — Initialized sorting helper instance.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude } from '@dxtmisha/constructor'

const activeColumn = ref<string | undefined>('age')
const activeDir = ref<'asc' | 'desc' | undefined>('desc')

const sort = new SortInclude(
  props,
  () => search.list,
  activeColumn,
  activeDir
)
`})}),`
`,c.jsx(t.h3,{id:`reactive-state--getters`,children:`Reactive State & Getters`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get column(): string | undefined`}),` — Returns the primary active sort column key (`,c.jsx(t.code,{children:`columns.value[0]?.column`}),`), or `,c.jsx(t.code,{children:`undefined`}),` when sorting is inactive.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get dir(): SortDir`}),` — Returns the primary active sort direction (`,c.jsx(t.code,{children:`'asc'`}),` or `,c.jsx(t.code,{children:`'desc'`}),`), defaulting to `,c.jsx(t.code,{children:`'asc'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSort(): boolean`}),` — Returns `,c.jsx(t.code,{children:`true`}),` when at least one valid sort column specification is active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[]`}),` — Returns the memoized `,c.jsx(t.code,{children:`sortedList.value`}),` array (sorted when active, or a non-mutated copy of the source list).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`sortcolumn`,children:`SortColumn`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`string | readonly string[] | Record<string, SortDir>`}),` — Single column key (with optional `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),` prefix), list/tuple of column keys, or object map of column keys to directions.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludelist`,children:`SortIncludeList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly T[] | Readonly<Ref<readonly T[] | undefined>> | (() => readonly T[] | Readonly<Ref<readonly T[] | undefined>> | undefined)`}),` — Source list accepted by the `,c.jsx(t.code,{children:`targetList`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesort`,children:`SortIncludeSort`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortColumn | Readonly<Ref<SortColumn | undefined>> | (() => SortColumn | Readonly<Ref<SortColumn | undefined>> | undefined)`}),` — Priority column specification accepted by the `,c.jsx(t.code,{children:`sort`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortincludesortdir`,children:`SortIncludeSortDir`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`SortDir | Readonly<Ref<SortDir | undefined>> | (() => SortDir | Readonly<Ref<SortDir | undefined>> | undefined)`}),` — Priority sort direction accepted by the `,c.jsx(t.code,{children:`sortDir`}),` constructor parameter.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`sortpropsinclude`,children:`SortPropsInclude`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list?: T[]`}),` — Input array of items used when `,c.jsx(t.code,{children:`targetList`}),` is omitted or resolves to `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sort?: SortColumn`}),` — Column(s) or property path(s) to sort by.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortDir?: SortDir`}),` — Default sorting direction (`,c.jsx(t.code,{children:`'asc'`}),` or `,c.jsx(t.code,{children:`'desc'`}),`) applied to columns without an explicit `,c.jsx(t.code,{children:`-`}),`/`,c.jsx(t.code,{children:`+`}),` prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`sortFunction?: SortFunction<T>`}),` — Optional custom comparator `,c.jsx(t.code,{children:`(a, b, column?, dir?) => number`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`orchestrator-integration-architecture`,children:`Orchestrator Integration Architecture`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`SortInclude`}),` serves as the base sorting engine in `,c.jsx(t.code,{children:`Table`}),` (extended by `,c.jsx(t.code,{children:`TableSort`}),`) and sits in the middle of the reactive data pipeline (`,c.jsx(t.code,{children:`SearchInclude -> TableSort -> PaginationInclude`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { SortInclude, type SortPropsInclude, type SortColumn } from '@dxtmisha/constructor'
import type { SortColumnItem, SortDir } from '@dxtmisha/functional'

export class CustomTableSort<T = unknown> extends SortInclude<T> {
  readonly sortColumn = ref<SortColumn | undefined>()
  readonly sortDirection = ref<SortDir | undefined>()

  constructor(
    props: Readonly<SortPropsInclude<T>>,
    targetList?: () => readonly T[] | undefined
  ) {
    super(
      props,
      targetList,
      () => this.sortColumn.value,
      () => this.sortDirection.value
    )
  }

  readonly onSort = (item: SortColumnItem): void => {
    this.sortColumn.value = item.column ?? ''
    this.sortDirection.value = item.dir
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};