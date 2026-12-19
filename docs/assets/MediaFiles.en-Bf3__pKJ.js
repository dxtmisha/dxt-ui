import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaFiles - File Metadata Catalog and Path Verification`}),`
`,c.jsx(n.h1,{id:`mediafiles-class`,children:`MediaFiles Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaFiles`}),` class is a `,c.jsx(n.strong,{children:`Primary Class (Static)`}),` that provides centralized file catalog lookups, MIME type matching, category-based neutral icon resolution, and path/URL detection. It acts as the core metadata provider for `,c.jsx(n.code,{children:`@dxtmisha/media`}),`, integrating seamlessly with `,c.jsx(n.code,{children:`MediaFileIcon`}),` to deliver custom icons.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Comprehensive File Catalog`}),` — preconfigured metadata for 85+ file extensions, categories, and MIME types.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Intelligent Fallback Resolution`}),` — resolves files by extension, code, or MIME type, automatically falling back to category icons or the universal neutral file icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Category-level Neutral Icons`}),` — quickly retrieves generic icons representing entire file groups (e.g. `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`video`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`table`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Path & URL Verification`}),` — detects whether an arbitrary string represents a file system path, relative link, or remote URL (`,c.jsx(n.code,{children:`isLink`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Icon Integration`}),` — automatically enriches returned items with custom icons registered in `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`The class is static and does not require instantiation. All methods are invoked directly on `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`path--type-inspection`,children:`Path & Type Inspection`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isLink(path: string): boolean`}),` — determines whether the specified string is a file system path or a web URL (checks for `,c.jsx(n.code,{children:`/`}),` or `,c.jsx(n.code,{children:`\\`}),`, excluding MIME types).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static isMime(mime: string): boolean`}),` — checks whether the specified string is a registered MIME type.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`lookup--registry`,children:`Lookup & Registry`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get(code: string): MediaFileItem`}),` — retrieves the file metadata item by its extension or code, falling back to MIME matching or the default neutral item, with custom icons applied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByCategory(category: MediaFileCategoryOrCode): MediaFileItem | undefined`}),` — returns a category-level neutral file configuration item matching the specified category or file code.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getByMime(mime: string): MediaFileItem | undefined`}),` — retrieves a file metadata item matching the given MIME type with custom icons applied.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getList(): MediaFileList`}),` — returns the complete array of all supported file configuration items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getNeutral(): MediaFileItem`}),` — returns the universal default neutral file item with any registered custom icon applied.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Enum of supported file categories: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsx(n.p,{children:`Enum of file item classification groups:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`neutral`}),` — universal fallback file icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category`}),` — generic category-level icon (e.g., generic image or document).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`standard`}),` — specific format or file extension icon (e.g., PNG, PDF, ZIP).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — unique file code or primary extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — human-readable display label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — list of supported file extensions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — associated MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — resolved SVG icon markup or URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — file category enum value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — classification group enum value.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`mediafilelist`,children:`MediaFileList`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`MediaFileItem[]`}),` — array of all file configuration items.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};