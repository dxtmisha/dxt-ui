import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/media/1. File Icons`}),`
`,c.jsx(n.h1,{id:`file-icons-connection-and-integration`,children:`File Icons: Connection and Integration`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`@dxtmisha/media`}),` provides a comprehensive, zero-dependency file icon and metadata subsystem designed for modern web applications and design systems. It includes 85+ vector SVG icons, automatic file type classification, and multiple connection patterns ranging from dictionary access to dynamic resolution and custom icon overrides.`]}),`
`,c.jsx(n.h2,{id:`connection-approaches`,children:`Connection Approaches`}),`
`,c.jsx(n.p,{children:`Depending on your architecture, you can connect and use file icons using three primary patterns:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`File Icons Dictionary & Registration (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),` — access icons by code from the `,c.jsx(n.code,{children:`fileIcons`}),` dictionary or initialize the static registry via `,c.jsx(n.code,{children:`registerFileIcons()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Dynamic Resolution via `,c.jsx(n.code,{children:`MediaFile`})]}),` — ideal for file uploads, download lists, and tables where file paths or browser `,c.jsx(n.code,{children:`File`}),` objects are received at runtime.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Custom Icon Registry via `,c.jsx(n.code,{children:`MediaFileIcon`})]}),` — allows your application or theme to override built-in icons or register custom brand formats globally.`]}),`
`]}),`
`,c.jsxs(n.h2,{id:`the-filests-module-dxtmishamediafiles`,children:[`The `,c.jsx(n.code,{children:`files.ts`}),` Module (`,c.jsx(n.code,{children:`@dxtmisha/media/files`}),`)`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`files.ts`}),` module serves as the primary asset source for file vector icons. It exports:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`fileIcons`}),` dictionary containing all registered SVG icons indexed by code.`]}),`
`,c.jsxs(n.li,{children:[`The `,c.jsx(n.code,{children:`registerFileIcons()`}),` initialization function.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Note: Individual icons are not exported as separate variables; all icons are accessed through the `,c.jsx(n.code,{children:`fileIcons`}),` dictionary or resolved dynamically via `,c.jsx(n.code,{children:`MediaFile`}),` / `,c.jsx(n.code,{children:`MediaFiles`}),`.`]}),`
`,c.jsxs(n.h3,{id:`1-registerfileicons-helper`,children:[`1. `,c.jsx(n.code,{children:`registerFileIcons()`}),` Helper`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`registerFileIcons()`}),` function automatically loads all default vector icons from `,c.jsx(n.code,{children:`fileIcons`}),` into the `,c.jsx(n.code,{children:`MediaFileIcon`}),` static registry with a single call:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { registerFileIcons } from '@dxtmisha/media/files'

// Registers all default file icons in the MediaFileIcon registry
registerFileIcons()
`})}),`
`,c.jsxs(n.p,{children:[`Once called, `,c.jsx(n.code,{children:`MediaFileIcon.get(code)`}),` and `,c.jsx(n.code,{children:`MediaFiles.get(code)`}),` immediately have access to all registered vector icons across your entire application.`]}),`
`,c.jsxs(n.h3,{id:`2-the-fileicons-dictionary`,children:[`2. The `,c.jsx(n.code,{children:`fileIcons`}),` Dictionary`]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`fileIcons`}),` object is a typed dictionary (`,c.jsx(n.code,{children:`MediaFileIcons`}),`) mapping format codes, categories, and neutral identifiers to their raw SVG strings:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Default Neutral File Icon`}),`: `,c.jsx(n.code,{children:`fileIcons['file']`}),` — the universal fallback file icon.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Category Neutral Icons`}),`: `,c.jsx(n.code,{children:`fileIcons['archive']`}),`, `,c.jsx(n.code,{children:`fileIcons['audio']`}),`, `,c.jsx(n.code,{children:`fileIcons['code']`}),`, `,c.jsx(n.code,{children:`fileIcons['config']`}),`, `,c.jsx(n.code,{children:`fileIcons['database']`}),`, `,c.jsx(n.code,{children:`fileIcons['document']`}),`, `,c.jsx(n.code,{children:`fileIcons['executable']`}),`, `,c.jsx(n.code,{children:`fileIcons['folder']`}),`, `,c.jsx(n.code,{children:`fileIcons['font']`}),`, `,c.jsx(n.code,{children:`fileIcons['image']`}),`, `,c.jsx(n.code,{children:`fileIcons['presentation']`}),`, `,c.jsx(n.code,{children:`fileIcons['table']`}),`, `,c.jsx(n.code,{children:`fileIcons['text']`}),`, `,c.jsx(n.code,{children:`fileIcons['vector']`}),`, `,c.jsx(n.code,{children:`fileIcons['video']`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Specific Formats`}),`: `,c.jsx(n.code,{children:`fileIcons['7z']`}),`, `,c.jsx(n.code,{children:`fileIcons['pdf']`}),`, `,c.jsx(n.code,{children:`fileIcons['docx']`}),`, `,c.jsx(n.code,{children:`fileIcons['png']`}),`, `,c.jsx(n.code,{children:`fileIcons['zip']`}),`, `,c.jsx(n.code,{children:`fileIcons['xlsx']`}),`, and 70+ others.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { fileIcons } from '@dxtmisha/media/files'

// Direct dictionary access by format or category code
const pdfSvg = fileIcons['pdf']
const documentCategorySvg = fileIcons['document']
const defaultFileSvg = fileIcons['file']
`})}),`
`,c.jsx(n.p,{children:`In Vue 3 templates:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<template>
  <div class="file-item">
    <span class="file-icon" v-html="fileIcons['pdf']" />
    <span class="file-name">Annual_Report.pdf</span>
  </div>
</template>

<script setup lang="ts">
import { fileIcons } from '@dxtmisha/media/files'
<\/script>
`})}),`
`,c.jsxs(n.h2,{id:`dynamic-resolution-with-mediafile`,children:[`Dynamic Resolution with `,c.jsx(n.code,{children:`MediaFile`})]}),`
`,c.jsxs(n.p,{children:[`When working with user uploads, external URLs, or file records, use the `,c.jsx(n.code,{children:`MediaFile`}),` class. It inspects filenames, paths, and `,c.jsx(n.code,{children:`File`}),` objects to resolve extensions, categories, and the corresponding SVG icon automatically:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFile, MediaFileCategory } from '@dxtmisha/media'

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
`,c.jsxs(n.h3,{id:`browser-file-object-support`,children:[`Browser `,c.jsx(n.code,{children:`File`}),` Object Support`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`MediaFile`}),` natively accepts standard browser `,c.jsx(n.code,{children:`File`}),` instances (e.g., from an `,c.jsx(n.code,{children:`<input type="file">`}),` or Drag-and-Drop dropzone):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`function handleFileUpload(event: Event) {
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
`,c.jsxs(n.h2,{id:`registering-custom-icons-with-mediafileicon`,children:[`Registering Custom Icons with `,c.jsx(n.code,{children:`MediaFileIcon`})]}),`
`,c.jsxs(n.p,{children:[`If your project requires custom branded file icons or needs to support proprietary file extensions, you can register them globally using `,c.jsx(n.code,{children:`MediaFileIcon`}),`.`]}),`
`,c.jsx(n.h3,{id:`single-icon-registration`,children:`Single Icon Registration`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

// Register a custom SVG icon for a format code or extension
MediaFileIcon.add('fig', '<svg viewBox="0 0 24 24"><path d="..."/></svg>')

// Check if a custom icon exists
if (MediaFileIcon.has('fig')) {
  console.log(MediaFileIcon.get('fig'))
}
`})}),`
`,c.jsx(n.h3,{id:`batch-icon-registration`,children:`Batch Icon Registration`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFileIcon } from '@dxtmisha/media'

MediaFileIcon.addList({
  sketch: '<svg class="custom-sketch">...</svg>',
  blender: '<svg class="custom-blend">...</svg>',
  cad: '<svg class="custom-cad">...</svg>'
})
`})}),`
`,c.jsxs(n.p,{children:[`Once registered, any call to `,c.jsx(n.code,{children:`new MediaFile('design.sketch').icon`}),` or `,c.jsx(n.code,{children:`MediaFiles.get('sketch')`}),` will automatically return your custom SVG icon.`]}),`
`,c.jsxs(n.h2,{id:`catalog-lookups-with-mediafiles`,children:[`Catalog Lookups with `,c.jsx(n.code,{children:`MediaFiles`})]}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`MediaFiles`}),` class provides static methods to inspect the global file format catalog without instantiating objects:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { MediaFiles, MediaFileCategory } from '@dxtmisha/media'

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
`,c.jsxs(n.h2,{id:`integration-with-dxtmishafunctional-basic-icons`,children:[`Integration with `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` (`,c.jsx(n.code,{children:`Icons`}),`)`]}),`
`,c.jsxs(n.p,{children:[`You can register file icons into the global `,c.jsx(n.code,{children:`Icons`}),` registry to make them available across all UI components:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { Icons } from '@dxtmisha/functional-basic'
import { fileIcons } from '@dxtmisha/media/files'

// Register into the global icon store from the fileIcons dictionary
Icons.add('file-pdf', fileIcons['pdf'])
Icons.add('file-zip', fileIcons['zip'])

// Retrieve anywhere in the application
const iconSvg = await Icons.get('file-pdf')
`})}),`
`,c.jsx(n.h2,{id:`supported-file-categories`,children:`Supported File Categories`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Archive (`,c.jsx(n.code,{children:`archive`}),`)`]}),` — `,c.jsx(n.code,{children:`zip`}),`, `,c.jsx(n.code,{children:`rar`}),`, `,c.jsx(n.code,{children:`7z`}),`, `,c.jsx(n.code,{children:`tar`}),`, `,c.jsx(n.code,{children:`gz`}),`, `,c.jsx(n.code,{children:`iso`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Audio (`,c.jsx(n.code,{children:`audio`}),`)`]}),` — `,c.jsx(n.code,{children:`mp3`}),`, `,c.jsx(n.code,{children:`wav`}),`, `,c.jsx(n.code,{children:`flac`}),`, `,c.jsx(n.code,{children:`aac`}),`, `,c.jsx(n.code,{children:`ogg`}),`, `,c.jsx(n.code,{children:`m4a`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Code (`,c.jsx(n.code,{children:`code`}),`)`]}),` — `,c.jsx(n.code,{children:`ts`}),`, `,c.jsx(n.code,{children:`js`}),`, `,c.jsx(n.code,{children:`json`}),`, `,c.jsx(n.code,{children:`html`}),`, `,c.jsx(n.code,{children:`css`}),`, `,c.jsx(n.code,{children:`py`}),`, `,c.jsx(n.code,{children:`cpp`}),`, `,c.jsx(n.code,{children:`php`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Document (`,c.jsx(n.code,{children:`document`}),`)`]}),` — `,c.jsx(n.code,{children:`pdf`}),`, `,c.jsx(n.code,{children:`doc`}),`, `,c.jsx(n.code,{children:`docx`}),`, `,c.jsx(n.code,{children:`odt`}),`, `,c.jsx(n.code,{children:`rtf`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Image (`,c.jsx(n.code,{children:`image`}),`)`]}),` — `,c.jsx(n.code,{children:`png`}),`, `,c.jsx(n.code,{children:`jpg`}),`, `,c.jsx(n.code,{children:`jpeg`}),`, `,c.jsx(n.code,{children:`gif`}),`, `,c.jsx(n.code,{children:`svg`}),`, `,c.jsx(n.code,{children:`webp`}),`, `,c.jsx(n.code,{children:`bmp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Presentation (`,c.jsx(n.code,{children:`presentation`}),`)`]}),` — `,c.jsx(n.code,{children:`ppt`}),`, `,c.jsx(n.code,{children:`pptx`}),`, `,c.jsx(n.code,{children:`odp`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Table (`,c.jsx(n.code,{children:`table`}),`)`]}),` — `,c.jsx(n.code,{children:`xls`}),`, `,c.jsx(n.code,{children:`xlsx`}),`, `,c.jsx(n.code,{children:`csv`}),`, `,c.jsx(n.code,{children:`ods`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Video (`,c.jsx(n.code,{children:`video`}),`)`]}),` — `,c.jsx(n.code,{children:`mp4`}),`, `,c.jsx(n.code,{children:`webm`}),`, `,c.jsx(n.code,{children:`mkv`}),`, `,c.jsx(n.code,{children:`avi`}),`, `,c.jsx(n.code,{children:`mov`})]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`System (`,c.jsx(n.code,{children:`system`}),`)`]}),` — `,c.jsx(n.code,{children:`exe`}),`, `,c.jsx(n.code,{children:`apk`}),`, `,c.jsx(n.code,{children:`dmg`}),`, `,c.jsx(n.code,{children:`app`})]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};