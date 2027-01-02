import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/media/1. File Icons`}),`
`,c.jsx(t.h1,{id:`file-icons-connection-and-integration`,children:`File Icons: Connection and Integration`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`@dxtmisha/media`}),` provides a comprehensive, zero-dependency file icon and metadata subsystem designed for modern web applications and design systems. It includes 85+ vector SVG icons, automatic file type classification, and multiple connection patterns ranging from dictionary access to dynamic resolution and custom icon overrides.`]}),`
`,c.jsx(t.h2,{id:`connection-approaches`,children:`Connection Approaches`}),`
`,c.jsx(t.p,{children:`Depending on your architecture, you can connect and use file icons using three primary patterns:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`File Icons Dictionary & Registration (`,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`)`]}),` — access icons by code from the `,c.jsx(t.code,{children:`fileIcons`}),` dictionary or initialize the static registry via `,c.jsx(t.code,{children:`registerFileIcons()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Dynamic Resolution via `,c.jsx(t.code,{children:`MediaFile`})]}),` — ideal for file uploads, download lists, and tables where file paths or browser `,c.jsx(t.code,{children:`File`}),` objects are received at runtime.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Custom Icon Registry via `,c.jsx(t.code,{children:`MediaFileIcon`})]}),` — allows your application or theme to override built-in icons or register custom brand formats globally.`]}),`
`]}),`
`,c.jsxs(t.h2,{id:`the-filests-module-dxtmishamediafiles`,children:[`The `,c.jsx(t.code,{children:`files.ts`}),` Module (`,c.jsx(t.code,{children:`@dxtmisha/media/files`}),`)`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`files.ts`}),` module serves as the primary asset source for file vector icons. It exports:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`fileIcons`}),` dictionary containing all registered SVG icons indexed by code.`]}),`
`,c.jsxs(t.li,{children:[`The `,c.jsx(t.code,{children:`registerFileIcons()`}),` initialization function.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Note: Individual icons are not exported as separate variables; all icons are accessed through the `,c.jsx(t.code,{children:`fileIcons`}),` dictionary or resolved dynamically via `,c.jsx(t.code,{children:`MediaFile`}),` / `,c.jsx(t.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsxs(t.h3,{id:`1-registerfileicons-helper`,children:[`1. `,c.jsx(t.code,{children:`registerFileIcons()`}),` Helper`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`registerFileIcons()`}),` function automatically loads all default vector icons from `,c.jsx(t.code,{children:`fileIcons`}),` into the `,c.jsx(t.code,{children:`MediaFileIcon`}),` static registry with a single call:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { registerFileIcons } from '@dxtmisha/media/files'

// Registers all default file icons in the MediaFileIcon registry
registerFileIcons()
`})}),`
`,c.jsxs(t.p,{children:[`Once called, `,c.jsx(t.code,{children:`MediaFileIcon.get(code)`}),` and `,c.jsx(t.code,{children:`MediaFiles.get(code)`}),` immediately have access to all registered vector icons across your entire application.`]}),`
`,c.jsxs(t.h3,{id:`2-the-fileicons-dictionary`,children:[`2. The `,c.jsx(t.code,{children:`fileIcons`}),` Dictionary`]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`fileIcons`}),` object is a typed dictionary (`,c.jsx(t.code,{children:`MediaFileIcons`}),`) mapping format codes, categories, and neutral identifiers to their raw SVG strings:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Default Neutral File Icon`}),`: `,c.jsx(t.code,{children:`fileIcons['file']`}),` — the universal fallback file icon.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Category Neutral Icons`}),`: `,c.jsx(t.code,{children:`fileIcons['archive']`}),`, `,c.jsx(t.code,{children:`fileIcons['audio']`}),`, `,c.jsx(t.code,{children:`fileIcons['code']`}),`, `,c.jsx(t.code,{children:`fileIcons['config']`}),`, `,c.jsx(t.code,{children:`fileIcons['database']`}),`, `,c.jsx(t.code,{children:`fileIcons['document']`}),`, `,c.jsx(t.code,{children:`fileIcons['executable']`}),`, `,c.jsx(t.code,{children:`fileIcons['folder']`}),`, `,c.jsx(t.code,{children:`fileIcons['font']`}),`, `,c.jsx(t.code,{children:`fileIcons['image']`}),`, `,c.jsx(t.code,{children:`fileIcons['presentation']`}),`, `,c.jsx(t.code,{children:`fileIcons['table']`}),`, `,c.jsx(t.code,{children:`fileIcons['text']`}),`, `,c.jsx(t.code,{children:`fileIcons['vector']`}),`, `,c.jsx(t.code,{children:`fileIcons['video']`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Specific Formats`}),`: `,c.jsx(t.code,{children:`fileIcons['7z']`}),`, `,c.jsx(t.code,{children:`fileIcons['pdf']`}),`, `,c.jsx(t.code,{children:`fileIcons['docx']`}),`, `,c.jsx(t.code,{children:`fileIcons['png']`}),`, `,c.jsx(t.code,{children:`fileIcons['zip']`}),`, `,c.jsx(t.code,{children:`fileIcons['xlsx']`}),`, and 70+ others.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { fileIcons } from '@dxtmisha/media/files'

// Direct dictionary access by format or category code
const pdfSvg = fileIcons['pdf']
const documentCategorySvg = fileIcons['document']
const defaultFileSvg = fileIcons['file']
`})}),`
`,c.jsx(t.p,{children:`In Vue 3 templates:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<template>
  <div class="file-item">
    <span class="file-icon" v-html="fileIcons['pdf']" />
    <span class="file-name">Annual_Report.pdf</span>
  </div>
</template>

<script setup lang="ts">
import { fileIcons } from '@dxtmisha/media/files'
<\/script>
`})}),`
`,c.jsxs(t.h2,{id:`dynamic-resolution-with-mediafile`,children:[`Dynamic Resolution with `,c.jsx(t.code,{children:`MediaFile`})]}),`
`,c.jsxs(t.p,{children:[`When working with user uploads, external URLs, or file records, use the `,c.jsx(t.code,{children:`MediaFile`}),` class. It inspects filenames, paths, and `,c.jsx(t.code,{children:`File`}),` objects to resolve extensions, categories, and the corresponding SVG icon automatically:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

// From a full remote URL with parameters
const remoteFile = new MediaFile('https://cdn.example.com/docs/spec.2026.docx?v=3#summary')

console.log(remoteFile.name)       // 'spec.2026.docx'
console.log(remoteFile.baseName)   // 'spec.2026'
console.log(remoteFile.extension)  // 'docx'
console.log(remoteFile.category)   // MediaFileCategory.document
console.log(remoteFile.isDocument()) // true

// Resolved SVG icon markup (uses custom icon if registered, or built-in SVG)
const svgMarkup = remoteFile.icon
`})}),`
`,c.jsxs(t.h3,{id:`browser-file-object-support`,children:[`Browser `,c.jsx(t.code,{children:`File`}),` Object Support`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`MediaFile`}),` natively accepts standard browser `,c.jsx(t.code,{children:`File`}),` instances (e.g., from an `,c.jsx(t.code,{children:`<input type="file">`}),` or Drag-and-Drop dropzone):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`function handleFileUpload(event: Event) {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0]

  if (file) {
    const media = new MediaFile(file)

    console.log(media.name)        // File name from browser
    console.log(media.mime)        // Native MIME type (e.g. 'image/png')
    console.log(media.isImage())   // true
    console.log(media.icon)        // Vector icon markup
  }
}
`})}),`
`,c.jsxs(t.h2,{id:`registering-custom-icons-with-mediafileicon`,children:[`Registering Custom Icons with `,c.jsx(t.code,{children:`MediaFileIcon`})]}),`
`,c.jsxs(t.p,{children:[`If your project requires custom branded file icons or needs to support proprietary file extensions, you can register them globally using `,c.jsx(t.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(t.h3,{id:`single-icon-registration`,children:`Single Icon Registration`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Register a custom SVG icon for a format code or extension
MediaFileIcon.add('fig', '<svg viewBox="0 0 24 24"><path d="..."/></svg>')

// Check if a custom icon exists
if (MediaFileIcon.has('fig')) {
  console.log(MediaFileIcon.get('fig'))
}
`})}),`
`,c.jsx(t.h3,{id:`batch-icon-registration`,children:`Batch Icon Registration`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

MediaFileIcon.addList({
  sketch: '<svg class="custom-sketch">...</svg>',
  blender: '<svg class="custom-blend">...</svg>',
  cad: '<svg class="custom-cad">...</svg>'
})
`})}),`
`,c.jsxs(t.p,{children:[`Once registered, any call to `,c.jsx(t.code,{children:`new MediaFile('design.sketch').icon`}),` or `,c.jsx(t.code,{children:`MediaFiles.get('sketch')`}),` will automatically return your custom SVG icon.`]}),`
`,c.jsxs(t.h2,{id:`catalog-lookups-with-mediafiles`,children:[`Catalog Lookups with `,c.jsx(t.code,{children:`MediaFiles`})]}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`MediaFiles`}),` class provides static methods to inspect the global file format catalog without instantiating objects:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

// Check if a string is a link or path
MediaFiles.isLink('https://example.com/asset.zip') // true
MediaFiles.isLink('archive.zip')                   // false

// Get metadata configuration item by extension
const item = MediaFiles.get('xlsx')
console.log(item.name)       // 'Excel'
console.log(item.category)   // 'table'
console.log(item.extensions) // ['xls', 'xlsx']

// Retrieve a generic category icon (e.g. for unknown images or tables)
const categoryNeutral = MediaFiles.getByCategory(MediaFileCategory.image)

// Fallback universal neutral file icon
const defaultNeutral = MediaFiles.getNeutral()
`})}),`
`,c.jsxs(t.h2,{id:`integration-with-dxtmishafunctional-basic-icons`,children:[`Integration with `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(t.code,{children:`Icons`}),`)`]}),`
`,c.jsxs(t.p,{children:[`You can register file icons into the global `,c.jsx(t.code,{children:`Icons`}),` registry to make them available across all UI components:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional-basic'
import { fileIcons } from '@dxtmisha/media/files'

// Register into the global icon store from the fileIcons dictionary
Icons.add('file-pdf', fileIcons['pdf'])
Icons.add('file-zip', fileIcons['zip'])

// Retrieve anywhere in the application
const iconSvg = await Icons.get('file-pdf')
`})}),`
`,c.jsx(t.h2,{id:`supported-file-categories`,children:`Supported File Categories`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Archive (`,c.jsx(t.code,{children:`archive`}),`)`]}),` — `,c.jsx(t.code,{children:`zip`}),`, `,c.jsx(t.code,{children:`rar`}),`, `,c.jsx(t.code,{children:`7z`}),`, `,c.jsx(t.code,{children:`tar`}),`, `,c.jsx(t.code,{children:`gz`}),`, `,c.jsx(t.code,{children:`iso`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Audio (`,c.jsx(t.code,{children:`audio`}),`)`]}),` — `,c.jsx(t.code,{children:`mp3`}),`, `,c.jsx(t.code,{children:`wav`}),`, `,c.jsx(t.code,{children:`flac`}),`, `,c.jsx(t.code,{children:`aac`}),`, `,c.jsx(t.code,{children:`ogg`}),`, `,c.jsx(t.code,{children:`m4a`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Code (`,c.jsx(t.code,{children:`code`}),`)`]}),` — `,c.jsx(t.code,{children:`ts`}),`, `,c.jsx(t.code,{children:`js`}),`, `,c.jsx(t.code,{children:`json`}),`, `,c.jsx(t.code,{children:`html`}),`, `,c.jsx(t.code,{children:`css`}),`, `,c.jsx(t.code,{children:`py`}),`, `,c.jsx(t.code,{children:`cpp`}),`, `,c.jsx(t.code,{children:`php`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Document (`,c.jsx(t.code,{children:`document`}),`)`]}),` — `,c.jsx(t.code,{children:`pdf`}),`, `,c.jsx(t.code,{children:`doc`}),`, `,c.jsx(t.code,{children:`docx`}),`, `,c.jsx(t.code,{children:`odt`}),`, `,c.jsx(t.code,{children:`rtf`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Image (`,c.jsx(t.code,{children:`image`}),`)`]}),` — `,c.jsx(t.code,{children:`png`}),`, `,c.jsx(t.code,{children:`jpg`}),`, `,c.jsx(t.code,{children:`jpeg`}),`, `,c.jsx(t.code,{children:`gif`}),`, `,c.jsx(t.code,{children:`svg`}),`, `,c.jsx(t.code,{children:`webp`}),`, `,c.jsx(t.code,{children:`bmp`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Presentation (`,c.jsx(t.code,{children:`presentation`}),`)`]}),` — `,c.jsx(t.code,{children:`ppt`}),`, `,c.jsx(t.code,{children:`pptx`}),`, `,c.jsx(t.code,{children:`odp`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Table (`,c.jsx(t.code,{children:`table`}),`)`]}),` — `,c.jsx(t.code,{children:`xls`}),`, `,c.jsx(t.code,{children:`xlsx`}),`, `,c.jsx(t.code,{children:`csv`}),`, `,c.jsx(t.code,{children:`ods`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Video (`,c.jsx(t.code,{children:`video`}),`)`]}),` — `,c.jsx(t.code,{children:`mp4`}),`, `,c.jsx(t.code,{children:`webm`}),`, `,c.jsx(t.code,{children:`mkv`}),`, `,c.jsx(t.code,{children:`avi`}),`, `,c.jsx(t.code,{children:`mov`})]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`System (`,c.jsx(t.code,{children:`system`}),`)`]}),` — `,c.jsx(t.code,{children:`exe`}),`, `,c.jsx(t.code,{children:`apk`}),`, `,c.jsx(t.code,{children:`dmg`}),`, `,c.jsx(t.code,{children:`app`})]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};