import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaFiles - File Metadata Catalog and Path Verification`}),`
`,c.jsx(t.h1,{id:`mediafiles-class`,children:`MediaFiles Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaFiles`}),` class is a `,c.jsx(t.strong,{children:`Primary Class (Static)`}),` that provides centralized file catalog lookups, MIME type matching, category-based neutral icon resolution, and path/URL detection. It acts as the core metadata provider for `,c.jsx(t.code,{children:`@dxtmisha/media`}),`, integrating seamlessly with `,c.jsx(t.code,{children:`MediaFileIcon`}),` to deliver custom icons.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Comprehensive File Catalog`}),` — preconfigured metadata for 85+ file extensions, categories, and MIME types.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Intelligent Fallback Resolution`}),` — resolves files by extension, code, or MIME type, automatically falling back to category icons or the universal neutral file icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Category-level Neutral Icons`}),` — quickly retrieves generic icons representing entire file groups (e.g. `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`video`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`table`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Path & URL Verification`}),` — detects whether an arbitrary string represents a file system path, relative link, or remote URL (`,c.jsx(t.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Icon Integration`}),` — automatically enriches returned items with custom icons registered in `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`The class is static and does not require instantiation. All methods are invoked directly on `,c.jsx(t.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`path--type-inspection`,children:`Path & Type Inspection`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isLink(path: string): boolean`}),` — determines whether the specified string is a file system path or a web URL (checks for `,c.jsx(t.code,{children:`/`}),` or `,c.jsx(t.code,{children:`\\`}),`, excluding MIME types).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static isMime(mime: string): boolean`}),` — checks whether the specified string is a registered MIME type.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`lookup--registry`,children:`Lookup & Registry`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static get(code: string): MediaFileItem`}),` — retrieves the file metadata item by its extension or code, falling back to MIME matching or the default neutral item, with custom icons applied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — returns a category-level neutral file configuration item matching the specified category or file code.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — retrieves a file metadata item matching the given MIME type with custom icons applied.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getList(): MediaFileList`}),` — returns the complete array of all supported file configuration items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`static getNeutral(): MediaFileItem`}),` — returns the universal default neutral file item with any registered custom icon applied.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Enum of supported file categories: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(t.p,{children:`Enum of file item classification groups:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`neutral`}),` — universal fallback file icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category`}),` — generic category-level icon (e.g., generic image or document).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`standard`}),` — specific format or file extension icon (e.g., PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — unique file code or primary extension.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — human-readable display label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — list of supported file extensions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — associated MIME type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — resolved SVG icon markup or URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — file category enum value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — classification group enum value.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`MediaFileItem[]`}),` — array of all file configuration items.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Check whether a string is a path/link
MediaFiles.isLink('https://example.com/assets/report.pdf') // true
MediaFiles.isLink('report.pdf') // false

// Find metadata by extension or format code
const pdf = MediaFiles.get('pdf')
console.log(pdf.name) // 'PDF Document'
console.log(pdf.category) // 'document'

// Retrieve a generic category icon item
const imageCategory = MediaFiles.getByCategory(MediaFileCategory.image)
console.log(imageCategory?.name) // 'Image'

// Retrieve by MIME type
const jsonFile = MediaFiles.getByMime('application/json')
console.log(jsonFile?.code) // 'json'

// Universal neutral fallback
const neutral = MediaFiles.getNeutral()
console.log(neutral.code) // 'file'
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};