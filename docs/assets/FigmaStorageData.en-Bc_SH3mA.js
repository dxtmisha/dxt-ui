import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaStorageData - Storage data container`}),`
`,c.jsxs(n.h1,{id:`class-figmastoragedata`,children:[`Class `,c.jsx(n.code,{children:`FigmaStorageData`})]}),`
`,c.jsx(n.p,{children:`A low-level container for managing individual data entries within Figma's storage systems (Client Storage or Plugin Data). It tracks values along with their update time (age) and handles cache expiration logic.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cache Tracking`}),` — Automatically determines if data is still valid based on a configurable Time-To-Live (TTL).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Update Monitoring`}),` — Stores the timestamp of the last update to facilitate data freshness checks.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Serialization Ready`}),` — Provides methods to convert data to and from a standard storage format (`,c.jsx(n.code,{children:`FigmaStorageDataValue`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:`Initialize with a key name and an optional cache time in seconds.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FigmaStorageData } from '@dxtmisha/figma-code'

// Cache for 1 hour (3600 seconds)
const dataContainer = new FigmaStorageData<string>('user-name', 3600)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNull(): boolean`}),` — Checks if the current value is null or undefined.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCache(): boolean`}),` — Checks if the data is within its allowed cache lifetime.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(): boolean`}),` — Returns true if the value is defined and the cache is valid.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): T | undefined`}),` — Returns the current value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getAge(): number | undefined`}),` — Returns the timestamp of the last update.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(): string`}),` — Returns the unique storage key name (prefixed).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCache(): number | undefined`}),` — Returns the configured cache time.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`modifiers`,children:`Modifiers`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set(value?: T, age?: number): this`}),` — Manually sets both value and age.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setAge(age?: number): this`}),` — Sets the update time.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setValue(value?: T): this`}),` — Sets the value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setByObject(value?: FigmaStorageDataValue<T>): this`}),` — Sets data from a storage object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`update(value?: T): this`}),` — Updates the value and sets the age to the current timestamp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(): this`}),` — Clears the value and age.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`conversion`,children:`Conversion`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toValue(): FigmaStorageDataValue<T>`}),` — Converts the current state to a storage-compatible object.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(n.h4,{id:`figmastoragedatavaluet`,children:c.jsx(n.code,{children:`FigmaStorageDataValue<T>`})}),`
`,c.jsx(n.p,{children:`The structure used for persistent storage.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value: T`}),` — The actual data.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`age: number`}),` — The timestamp (ms) of when the data was saved.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};