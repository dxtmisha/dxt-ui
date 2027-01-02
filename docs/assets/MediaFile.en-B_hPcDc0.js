import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/Classes/MediaFile - File Metadata and Icon Management`}),`
`,c.jsx(t.h1,{id:`mediafile-class`,children:`MediaFile Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaFile`}),` class is a lightweight utility designed for parsing file paths, URLs, filenames, type codes, and `,c.jsx(t.code,{children:`File`}),` objects. It resolves SVG file icons, extracts file extensions and base names, and classifies files into categories (such as images, videos, documents, and archives) utilizing `,c.jsx(t.code,{children:`MediaFiles`}),` and `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Universal File Parsing`}),` — seamlessly handles `,c.jsx(t.code,{children:`File`}),` instances, full URLs with query parameters and hash fragments, absolute/relative paths, filenames, dotted extensions (`,c.jsx(t.code,{children:`.png`}),`), and plain type codes (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`7z`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SVG Icon Resolution`}),` — resolves SVG icon markup from the built-in library of 85+ vector file icons, falling back to category or generic neutral icons when unrecognized.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Custom Icon Support`}),` — automatically applies custom SVG icons registered in `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Categorization & Format Checks`}),` — provides instant category detection and boolean helpers (`,c.jsx(t.code,{children:`isImage`}),`, `,c.jsx(t.code,{children:`isVideo`}),`, `,c.jsx(t.code,{children:`isDocument`}),`, `,c.jsx(t.code,{children:`isStandard`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero Runtime Dependencies`}),` — pure string manipulation and catalog lookups, fully isomorphic and safe for SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Create an instance by providing a `,c.jsx(t.code,{children:`File`}),` object, file link, URL, filename, or file type code, with an optional MIME type override:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// From full URL
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// From filename
const fileFromName = new MediaFile('archive.tar.gz')

// From extension or type code
const fileFromCode = new MediaFile('png')

// From browser File object
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`properties--attributes`,children:`Properties & Attributes`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`baseName: string`}),` — returns the filename without its extension (e.g. `,c.jsx(t.code,{children:`'archive.tar'`}),` for `,c.jsx(t.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`blob: Blob | undefined`}),` — returns the underlying `,c.jsx(t.code,{children:`Blob`}),` or `,c.jsx(t.code,{children:`File`}),` object if the instance was created with one.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category: MediaFileCategory | undefined`}),` — returns the file category enum value (e.g. `,c.jsx(t.code,{children:`'image'`}),`, `,c.jsx(t.code,{children:`'video'`}),`, `,c.jsx(t.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — returns the normalized lowercase file extension without a dot (e.g. `,c.jsx(t.code,{children:`'png'`}),`, `,c.jsx(t.code,{children:`'pdf'`}),`). `,c.jsx(t.strong,{children:`Note:`}),` if initialized with a plain type or category code without a dot (e.g. `,c.jsx(t.code,{children:`'archive'`}),` or `,c.jsx(t.code,{children:`'file'`}),`), this code is retained in `,c.jsx(t.code,{children:`extension`}),` for backward compatibility (for paths without an extension, links such as `,c.jsx(t.code,{children:`https://example.com/download`}),`, or category MIME types like `,c.jsx(t.code,{children:`audio/*`}),`, returns an empty string `,c.jsx(t.code,{children:`''`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions: string[] | undefined`}),` — returns the list of supported extensions associated with the file format (for standard formats, all catalog extensions like `,c.jsx(t.code,{children:`['docx', 'dotx']`}),`; for plain codes without dots, `,c.jsx(t.code,{children:`[extension]`}),`; for links and paths without an extension, `,c.jsx(t.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: File | undefined`}),` — returns the underlying browser `,c.jsx(t.code,{children:`File`}),` object if the instance was created with one.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group: MediaFileGroup | undefined`}),` — returns the classification group of the file item (`,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon: string`}),` — returns the resolved SVG icon markup string.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: MediaFileItem`}),` — returns the complete metadata item from the file catalog (falls back to the default neutral item).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string | undefined`}),` — returns the detected or explicit MIME type in canonical lowercase.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — returns the full filename extracted from the path or URL (stripped of query parameters and hash fragments, with URL percent-encoded characters safely decoded).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`category--classification-checks`,children:`Category & Classification Checks`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isArchive(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file belongs to the archive category (`,c.jsx(t.code,{children:`zip`}),`, `,c.jsx(t.code,{children:`rar`}),`, `,c.jsx(t.code,{children:`7z`}),`, `,c.jsx(t.code,{children:`tar`}),`, `,c.jsx(t.code,{children:`gz`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAudio(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file belongs to the audio category (`,c.jsx(t.code,{children:`mp3`}),`, `,c.jsx(t.code,{children:`wav`}),`, `,c.jsx(t.code,{children:`flac`}),`, `,c.jsx(t.code,{children:`aac`}),`, `,c.jsx(t.code,{children:`ogg`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isBlobUrl(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the input is a Blob URL (`,c.jsx(t.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCategoryGroup(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file represents a category-level neutral icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isCode(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is source code or a data file (`,c.jsx(t.code,{children:`ts`}),`, `,c.jsx(t.code,{children:`js`}),`, `,c.jsx(t.code,{children:`json`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`css`}),`, `,c.jsx(t.code,{children:`py`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isConfig(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a configuration file (`,c.jsx(t.code,{children:`ini`}),`, `,c.jsx(t.code,{children:`env`}),`, `,c.jsx(t.code,{children:`conf`}),`, `,c.jsx(t.code,{children:`xml`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDatabase(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a database file (`,c.jsx(t.code,{children:`sql`}),`, `,c.jsx(t.code,{children:`db`}),`, `,c.jsx(t.code,{children:`sqlite`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDataUrl(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the input is an inline Data URL (`,c.jsx(t.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isDocument(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a document (`,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`doc`}),`, `,c.jsx(t.code,{children:`docx`}),`, `,c.jsx(t.code,{children:`odt`}),`, `,c.jsx(t.code,{children:`rtf`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isExecutable(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is an executable or installer (`,c.jsx(t.code,{children:`exe`}),`, `,c.jsx(t.code,{children:`dmg`}),`, `,c.jsx(t.code,{children:`apk`}),`, `,c.jsx(t.code,{children:`app`}),`, `,c.jsx(t.code,{children:`iso`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFolder(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file item represents a folder or directory.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isFont(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a font file (`,c.jsx(t.code,{children:`ttf`}),`, `,c.jsx(t.code,{children:`otf`}),`, `,c.jsx(t.code,{children:`woff`}),`, `,c.jsx(t.code,{children:`woff2`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isImage(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a raster or bitmap image (`,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`jpg`}),`, `,c.jsx(t.code,{children:`jpeg`}),`, `,c.jsx(t.code,{children:`gif`}),`, `,c.jsx(t.code,{children:`webp`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNeutral(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file represents the universal default neutral file icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isPresentation(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a presentation (`,c.jsx(t.code,{children:`ppt`}),`, `,c.jsx(t.code,{children:`pptx`}),`, `,c.jsx(t.code,{children:`odp`}),`, `,c.jsx(t.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isStandard(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file represents a standard specific file format or extension.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isSystem(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a system or generic file.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTable(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a spreadsheet or tabular data (`,c.jsx(t.code,{children:`xls`}),`, `,c.jsx(t.code,{children:`xlsx`}),`, `,c.jsx(t.code,{children:`csv`}),`, `,c.jsx(t.code,{children:`ods`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isText(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is plain text or markdown (`,c.jsx(t.code,{children:`txt`}),`, `,c.jsx(t.code,{children:`md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isUrl(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the input is a remote URL with HTTP or HTTPS protocol.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVector(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is vector graphics (`,c.jsx(t.code,{children:`svg`}),`, `,c.jsx(t.code,{children:`ai`}),`, `,c.jsx(t.code,{children:`eps`}),`, etc.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isVideo(): boolean`}),` — returns `,c.jsx(t.code,{children:`true`}),` if the file is a video (`,c.jsx(t.code,{children:`mp4`}),`, `,c.jsx(t.code,{children:`webm`}),`, `,c.jsx(t.code,{children:`mkv`}),`, `,c.jsx(t.code,{children:`avi`}),`, `,c.jsx(t.code,{children:`mov`}),`, etc.).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`state-management`,children:`State Management`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — clears all cached calculations (name, extension, MIME, metadata item) and returns the instance for chaining.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(t.p,{children:[`Enum representing file categories: `,c.jsx(t.code,{children:`archive`}),`, `,c.jsx(t.code,{children:`audio`}),`, `,c.jsx(t.code,{children:`code`}),`, `,c.jsx(t.code,{children:`config`}),`, `,c.jsx(t.code,{children:`database`}),`, `,c.jsx(t.code,{children:`document`}),`, `,c.jsx(t.code,{children:`executable`}),`, `,c.jsx(t.code,{children:`folder`}),`, `,c.jsx(t.code,{children:`font`}),`, `,c.jsx(t.code,{children:`image`}),`, `,c.jsx(t.code,{children:`presentation`}),`, `,c.jsx(t.code,{children:`system`}),`, `,c.jsx(t.code,{children:`table`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`vector`}),`, `,c.jsx(t.code,{children:`video`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(t.p,{children:[`Enum representing file item groups: `,c.jsx(t.code,{children:`neutral`}),`, `,c.jsx(t.code,{children:`category`}),`, `,c.jsx(t.code,{children:`standard`}),`.`]}),`
`,c.jsx(t.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`code: string`}),` — unique file code or primary extension.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — human-readable file format label.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extensions?: string[]`}),` — list of supported file extensions.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — primary MIME type.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`icon?: string`}),` — SVG icon markup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`category?: MediaFileCategoryValue`}),` — file category enum value.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`group?: MediaFileGroupValue`}),` — classification group enum value.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// SVG icon markup ready for rendering
const svgString = file.icon
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};