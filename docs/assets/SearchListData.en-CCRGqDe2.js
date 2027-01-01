import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Classes/SearchListData - Search Data Management`}),`
`,c.jsx(t.h1,{id:`searchlistdata-class`,children:`SearchListData Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`SearchListData`}),` class manages the source data list and its associated search cache. It handles the formatting of items, extraction of values from nested paths, and the application of highlight tags to matching strings.`]}),`
`,c.jsxs(t.p,{children:[`Fields with the `,c.jsx(t.code,{children:`Search`}),` suffix contain an HTML representation: source text is escaped and matches are wrapped in generated `,c.jsx(t.code,{children:`span`}),` elements. Unhighlighted fields are escaped too. Original object fields retain their values. Render `,c.jsx(t.code,{children:`*Search`}),` as prepared HTML; use the original field for plain text interpolation to avoid encoding the text twice.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Lazy Initialization`}),` — implements on-demand cache generation, ensuring performance overhead only occurs when a search is actively performed.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Search Caching`}),` — generates a flattened string representation of specified columns for each item to enable fast searching.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Nested Path Support`}),` — ability to extract data from deep object structures (e.g., `,c.jsx(t.code,{children:`'user.profile.name'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Highlighting`}),` — wraps matching parts of the string in HTML tags for visual feedback.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`CamelCase Formatting`}),` — transforms column paths into convenient property names (e.g., `,c.jsx(t.code,{children:`'user.name'`}),` becomes `,c.jsx(t.code,{children:`'userNameSearch'`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`To initialize the object, call the `,c.jsx(t.code,{children:`SearchListData(list, columns, item, options)`}),` constructor.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`list: T[] | undefined`}),` — the original array of data items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`columns: K | undefined`}),` — an array of property paths to search in.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: SearchListItem`}),` — the search item state.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: SearchListOptions`}),` — configuration options.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { SearchListData, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

const options = new SearchListOptions()
const item = new SearchListItem('alice', options)
const data = new SearchListData(
  [{ id: 1, name: 'Alice' }, { id: 2, name: 'Bob' }],
  ['name'],
  item,
  options
)

const results = data.forEach((originalItem, value) => {
  return data.toFormatItem(originalItem, true)
})
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — Checks if both the list and columns are initialized.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isList(): boolean`}),` — Checks if the source list is provided.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): T[] | undefined`}),` — Returns the original data list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getColumns(): K | undefined`}),` — Returns the current search columns.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findCacheItem(item: T)`}),` — Finds the cached search value for a specific original item.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setList(list: T[] | undefined): this`}),` — Updates the data list and regenerates the cache.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setColumns(columns?: string[]): this`}),` — Updates the search columns and regenerates the cache.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`processing`,children:`Processing`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toFormatItem(item: T, selection: boolean): object`}),` — Converts an original item into a formatted one with highlight tags.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`forEach(callback: Function): Array`}),` — Iterates over the cache and returns a list of items formatted via the callback.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`cache-generation`,children:`Cache Generation`}),`
`,c.jsx(t.p,{children:`The search system uses a lazy initialization strategy to optimize performance when working with large lists:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`On-Demand Generation`}),`: The cache is not built when the class is instantiated. Instead, it is generated the very first time a search operation requires it.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Invalidation`}),`: Calling `,c.jsx(t.code,{children:`setList()`}),` or `,c.jsx(t.code,{children:`setColumns()`}),` automatically destroys the existing cache. It will be seamlessly rebuilt during the next search.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Flattened Representation`}),`: To create the cache, the class iterates through the original list and extracts values from the specified `,c.jsx(t.code,{children:`columns`}),` (including deep paths). These values are converted to strings and concatenated into a single, space-separated string. This composite string is saved in `,c.jsx(t.code,{children:`SearchCacheItem.value`}),` and used for all subsequent, high-speed regular expression matching. This approach completely eliminates complex object traversal during active user typing.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`searchcacheitem`,children:`SearchCacheItem`}),`
`,c.jsx(t.p,{children:`Object representing a single item in the search cache:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: T`}),` — reference to the original data item.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: string`}),` — flattened string representation of the searchable columns.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`searchcache`,children:`SearchCache`}),`
`,c.jsxs(t.p,{children:[`A collection of `,c.jsx(t.code,{children:`SearchCacheItem`}),` objects used for efficient searching:
`,c.jsx(t.code,{children:`type SearchCache<T> = SearchCacheItem<T>[]`})]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};