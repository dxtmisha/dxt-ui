import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Classes/SearchListData - Search Data Management`}),`
`,c.jsx(n.h1,{id:`searchlistdata-class`,children:`SearchListData Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`SearchListData`}),` class manages the source data list and its associated search cache. It handles the formatting of items, extraction of values from nested paths, and the application of highlight tags to matching strings.`]}),`
`,c.jsxs(n.p,{children:[`Fields with the `,c.jsx(n.code,{children:`Search`}),` suffix contain an HTML representation: source text is escaped and matches are wrapped in generated `,c.jsx(n.code,{children:`span`}),` elements. Unhighlighted fields are escaped too. Original object fields retain their values. Render `,c.jsx(n.code,{children:`*Search`}),` as prepared HTML; use the original field for plain text interpolation to avoid encoding the text twice.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Lazy Initialization`}),` — implements on-demand cache generation, ensuring performance overhead only occurs when a search is actively performed.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Search Caching`}),` — generates a flattened string representation of specified columns for each item to enable fast searching.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nested Path Support`}),` — ability to extract data from deep object structures (e.g., `,c.jsx(n.code,{children:`'user.profile.name'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Highlighting`}),` — wraps matching parts of the string in HTML tags for visual feedback.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`CamelCase Formatting`}),` — transforms column paths into convenient property names (e.g., `,c.jsx(n.code,{children:`'user.name'`}),` becomes `,c.jsx(n.code,{children:`'userNameSearch'`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`To initialize the object, call the `,c.jsx(n.code,{children:`SearchListData(list, columns, item, options)`}),` constructor.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: T[] | undefined`}),` — the original array of data items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`columns: K | undefined`}),` — an array of property paths to search in.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: SearchListItem`}),` — the search item state.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: SearchListOptions`}),` — configuration options.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { SearchListData, SearchListItem, SearchListOptions } from '@dxtmisha/functional-basic'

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
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — Checks if both the list and columns are initialized.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isList(): boolean`}),` — Checks if the source list is provided.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getList(): T[] | undefined`}),` — Returns the original data list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getColumns(): K | undefined`}),` — Returns the current search columns.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findCacheItem(item: T)`}),` — Finds the cached search value for a specific original item.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setList(list: T[] | undefined): this`}),` — Updates the data list and regenerates the cache.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setColumns(columns?: string[]): this`}),` — Updates the search columns and regenerates the cache.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`processing`,children:`Processing`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toFormatItem(item: T, selection: boolean): object`}),` — Converts an original item into a formatted one with highlight tags.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`forEach(callback: Function): Array`}),` — Iterates over the cache and returns a list of items formatted via the callback.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`cache-generation`,children:`Cache Generation`}),`
`,c.jsx(n.p,{children:`The search system uses a lazy initialization strategy to optimize performance when working with large lists:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`On-Demand Generation`}),`: The cache is not built when the class is instantiated. Instead, it is generated the very first time a search operation requires it.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Invalidation`}),`: Calling `,c.jsx(n.code,{children:`setList()`}),` or `,c.jsx(n.code,{children:`setColumns()`}),` automatically destroys the existing cache. It will be seamlessly rebuilt during the next search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Flattened Representation`}),`: To create the cache, the class iterates through the original list and extracts values from the specified `,c.jsx(n.code,{children:`columns`}),` (including deep paths). These values are converted to strings and concatenated into a single, space-separated string. This composite string is saved in `,c.jsx(n.code,{children:`SearchCacheItem.value`}),` and used for all subsequent, high-speed regular expression matching. This approach completely eliminates complex object traversal during active user typing.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`searchcacheitem`,children:`SearchCacheItem`}),`
`,c.jsx(n.p,{children:`Object representing a single item in the search cache:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: T`}),` — reference to the original data item.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: string`}),` — flattened string representation of the searchable columns.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`searchcache`,children:`SearchCache`}),`
`,c.jsxs(n.p,{children:[`A collection of `,c.jsx(n.code,{children:`SearchCacheItem`}),` objects used for efficient searching:
`,c.jsx(n.code,{children:`type SearchCache<T> = SearchCacheItem<T>[]`})]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};