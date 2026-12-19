import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/Classes/MediaFile - File Metadata and Icon Management`}),`
`,c.jsx(n.h1,{id:`mediafile-class`,children:`MediaFile Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaFile`}),` class is a lightweight utility designed for parsing file paths, URLs, filenames, type codes, and `,c.jsx(n.code,{children:`File`}),` objects. It resolves SVG file icons, extracts file extensions and base names, and classifies files into categories (such as images, videos, documents, and archives) utilizing `,c.jsx(n.code,{children:`MediaFiles`}),` and `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Universal File Parsing`}),` — seamlessly handles `,c.jsx(n.code,{children:`File`}),` instances, full URLs with query parameters and hash fragments, absolute/relative paths, filenames, dotted extensions (`,c.jsx(n.code,{children:`.png`}),`), and plain type codes (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`7z`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SVG Icon Resolution`}),` — resolves SVG icon markup from the built-in library of 85+ vector file icons, falling back to category or generic neutral icons when unrecognized.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Custom Icon Support`}),` — automatically applies custom SVG icons registered in `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Categorization & Format Checks`}),` — provides instant category detection and boolean helpers (`,c.jsx(n.code,{children:`isImage`}),`, `,c.jsx(n.code,{children:`isVideo`}),`, `,c.jsx(n.code,{children:`isDocument`}),`, `,c.jsx(n.code,{children:`isStandard`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero Runtime Dependencies`}),` — pure string manipulation and catalog lookups, fully isomorphic and safe for SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Create an instance by providing a `,c.jsx(n.code,{children:`File`}),` object, file link, URL, filename, or file type code, with an optional MIME type override:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile } from '@dxtmisha/media'

// From full URL
const fileFromUrl = new MediaFile('https://example.com/assets/report.pdf?v=2#page=1')

// From filename
const fileFromName = new MediaFile('archive.tar.gz')

// From extension or type code
const fileFromCode = new MediaFile('png')

// From browser File object
const fileFromInput = new MediaFile(uploadedFile)
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`properties--attributes`,children:`Properties & Attributes`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`baseName: string`}),` — returns the filename without its extension (e.g. `,c.jsx(n.code,{children:`'archive.tar'`}),` for `,c.jsx(n.code,{children:`'archive.tar.gz'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`blob: Blob | undefined`}),` — returns the underlying `,c.jsx(n.code,{children:`Blob`}),` or `,c.jsx(n.code,{children:`File`}),` object if the instance was created with one.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category: MediaFileCategory | undefined`}),` — returns the file category enum value (e.g. `,c.jsx(n.code,{children:`'image'`}),`, `,c.jsx(n.code,{children:`'video'`}),`, `,c.jsx(n.code,{children:`'document'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — returns the normalized lowercase file extension without a dot (e.g. `,c.jsx(n.code,{children:`'png'`}),`, `,c.jsx(n.code,{children:`'pdf'`}),`). `,c.jsx(n.strong,{children:`Note:`}),` if initialized with a plain type or category code without a dot (e.g. `,c.jsx(n.code,{children:`'archive'`}),` or `,c.jsx(n.code,{children:`'file'`}),`), this code is retained in `,c.jsx(n.code,{children:`extension`}),` for backward compatibility (for paths without an extension, links such as `,c.jsx(n.code,{children:`https://example.com/download`}),`, or category MIME types like `,c.jsx(n.code,{children:`audio/*`}),`, returns an empty string `,c.jsx(n.code,{children:`''`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions: string[] | undefined`}),` — returns the list of supported extensions associated with the file format (for standard formats, all catalog extensions like `,c.jsx(n.code,{children:`['docx', 'dotx']`}),`; for plain codes without dots, `,c.jsx(n.code,{children:`[extension]`}),`; for links and paths without an extension, `,c.jsx(n.code,{children:`undefined`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: File | undefined`}),` — returns the underlying browser `,c.jsx(n.code,{children:`File`}),` object if the instance was created with one.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group: MediaFileGroup | undefined`}),` — returns the classification group of the file item (`,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon: string`}),` — returns the resolved SVG icon markup string.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: MediaFileItem`}),` — returns the complete metadata item from the file catalog (falls back to the default neutral item).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string | undefined`}),` — returns the detected or explicit MIME type in canonical lowercase.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — returns the full filename extracted from the path or URL (stripped of query parameters and hash fragments, with URL percent-encoded characters safely decoded).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`category--classification-checks`,children:`Category & Classification Checks`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isArchive(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file belongs to the archive category (`,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAudio(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file belongs to the audio category (`,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isBlobUrl(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the input is a Blob URL (`,c.jsx(n.code,{children:`blob:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCategoryGroup(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file represents a category-level neutral icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isCode(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is source code or a data file (`,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isConfig(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a configuration file (`,c.jsx(n.code,{children:`ini`}),`, `,c.jsx(n.code,{children:`env`}),`, `,c.jsx(n.code,{children:`conf`}),`, `,c.jsx(n.code,{children:`xml`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDatabase(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a database file (`,c.jsx(n.code,{children:`sql`}),`, `,c.jsx(n.code,{children:`db`}),`, `,c.jsx(n.code,{children:`sqlite`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDataUrl(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the input is an inline Data URL (`,c.jsx(n.code,{children:`data:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDocument(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a document (`,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isExecutable(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is an executable or installer (`,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`app`}),`, `,c.jsx(n.code,{children:`iso`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFolder(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file item represents a folder or directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isFont(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a font file (`,c.jsx(n.code,{children:`ttf`}),`, `,c.jsx(n.code,{children:`otf`}),`, `,c.jsx(n.code,{children:`woff`}),`, `,c.jsx(n.code,{children:`woff2`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isImage(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a raster or bitmap image (`,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`webp`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isNeutral(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file represents the universal default neutral file icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isPresentation(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a presentation (`,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`}),`, `,c.jsx(n.code,{children:`presentation`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isStandard(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file represents a standard specific file format or extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSystem(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a system or generic file.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTable(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a spreadsheet or tabular data (`,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isText(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is plain text or markdown (`,c.jsx(n.code,{children:`txt`}),`, `,c.jsx(n.code,{children:`md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isUrl(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the input is a remote URL with HTTP or HTTPS protocol.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVector(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is vector graphics (`,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`ai`}),`, `,c.jsx(n.code,{children:`eps`}),`, etc.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isVideo(): boolean`}),` — returns `,c.jsx(n.code,{children:`true`}),` if the file is a video (`,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`}),`, etc.).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`state-management`,children:`State Management`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — clears all cached calculations (name, extension, MIME, metadata item) and returns the instance for chaining.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`mediafilecategory`,children:`MediaFileCategory`}),`
`,c.jsxs(n.p,{children:[`Enum representing file categories: `,c.jsx(n.code,{children:`archive`}),`, `,c.jsx(n.code,{children:`audio`}),`, `,c.jsx(n.code,{children:`code`}),`, `,c.jsx(n.code,{children:`config`}),`, `,c.jsx(n.code,{children:`database`}),`, `,c.jsx(n.code,{children:`document`}),`, `,c.jsx(n.code,{children:`executable`}),`, `,c.jsx(n.code,{children:`folder`}),`, `,c.jsx(n.code,{children:`font`}),`, `,c.jsx(n.code,{children:`image`}),`, `,c.jsx(n.code,{children:`presentation`}),`, `,c.jsx(n.code,{children:`system`}),`, `,c.jsx(n.code,{children:`table`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`vector`}),`, `,c.jsx(n.code,{children:`video`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafilegroup`,children:`MediaFileGroup`}),`
`,c.jsxs(n.p,{children:[`Enum representing file item groups: `,c.jsx(n.code,{children:`neutral`}),`, `,c.jsx(n.code,{children:`category`}),`, `,c.jsx(n.code,{children:`standard`}),`.`]}),`
`,c.jsx(n.h3,{id:`mediafileitem`,children:`MediaFileItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`code: string`}),` — unique file code or primary extension.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — human-readable file format label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extensions?: string[]`}),` — list of supported file extensions.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — primary MIME type.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon?: string`}),` — SVG icon markup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: MediaFileCategoryValue`}),` — file category enum value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`group?: MediaFileGroupValue`}),` — classification group enum value.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

const file = new MediaFile('https://domain.com/downloads/invoice.2026.pdf?download=true#top')

console.log(file.name) // 'invoice.2026.pdf'
console.log(file.baseName) // 'invoice.2026'
console.log(file.extension) // 'pdf'
console.log(file.category) // MediaFileCategory.document
console.log(file.isDocument()) // true
console.log(file.isImage()) // false

// SVG icon markup ready for rendering
const svgString = file.icon
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};