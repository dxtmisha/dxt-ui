import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/figma-code/Classes/FigmaStorageData - Storage data container`}),`
`,c.jsxs(t.h1,{id:`class-figmastoragedata`,children:[`Class `,c.jsx(t.code,{children:`FigmaStorageData`})]}),`
`,c.jsx(t.p,{children:`A low-level container for managing individual data entries within Figma's storage systems (Client Storage or Plugin Data). It tracks values along with their update time (age) and handles cache expiration logic.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cache Tracking`}),` — Automatically determines if data is still valid based on a configurable Time-To-Live (TTL).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Update Monitoring`}),` — Stores the timestamp of the last update to facilitate data freshness checks.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Serialization Ready`}),` — Provides methods to convert data to and from a standard storage format (`,c.jsx(t.code,{children:`FigmaStorageDataValue`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(t.p,{children:`Initialize with a key name and an optional cache time in seconds.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FigmaStorageData } from '@dxtmisha/figma-code'

// Cache for 1 hour (3600 seconds)
const dataContainer = new FigmaStorageData<string>('user-name', 3600)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`state-checks`,children:`State Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNull(): boolean`}),` — Checks if the current value is null or undefined.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCache(): boolean`}),` — Checks if the data is within its allowed cache lifetime.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(): boolean`}),` — Returns true if the value is defined and the cache is valid.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`accessors`,children:`Accessors`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): T | undefined`}),` — Returns the current value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getAge(): number | undefined`}),` — Returns the timestamp of the last update.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(): string`}),` — Returns the unique storage key name (prefixed).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCache(): number | undefined`}),` — Returns the configured cache time.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`modifiers`,children:`Modifiers`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set(value?: T, age?: number): this`}),` — Manually sets both value and age.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setAge(age?: number): this`}),` — Sets the update time.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setValue(value?: T): this`}),` — Sets the value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setByObject(value?: FigmaStorageDataValue<T>): this`}),` — Sets data from a storage object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`update(value?: T): this`}),` — Updates the value and sets the age to the current timestamp.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(): this`}),` — Clears the value and age.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`conversion`,children:`Conversion`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValue(): FigmaStorageDataValue<T>`}),` — Converts the current state to a storage-compatible object.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`data-types`,children:`Data Types`}),`
`,c.jsx(t.h4,{id:`figmastoragedatavaluet`,children:c.jsx(t.code,{children:`FigmaStorageDataValue<T>`})}),`
`,c.jsx(t.p,{children:`The structure used for persistent storage.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value: T`}),` — The actual data.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`age: number`}),` — The timestamp (ms) of when the data was saved.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};