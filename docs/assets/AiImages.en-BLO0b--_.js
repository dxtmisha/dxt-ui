import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/ai/Classes/AiImages - Image Attachments & Compression Manager`}),`
`,c.jsx(n.h1,{id:`aiimages-class`,children:`AiImages Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`AiImages`}),` class extends `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`}),` to manage accumulated image attachments (`,c.jsx(n.code,{children:`add`}),`, `,c.jsx(n.code,{children:`get`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`toParts`}),`) and adds automatic client-side image compression via `,c.jsx(n.code,{children:`resizeImage`}),` from `,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),` using settings from `,c.jsx(n.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Extends `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),` — inherits defensive item cloning, `,c.jsx(n.code,{children:`add()`}),`, `,c.jsx(n.code,{children:`get()`}),`, `,c.jsx(n.code,{children:`reset()`}),`, and `,c.jsx(n.code,{children:`toParts()`}),` conversion to Vercel AI SDK `,c.jsx(n.code,{children:`FilePart[]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automatic Batch Compression`}),` — `,c.jsx(n.code,{children:`compress()`}),` resizes all accumulated images concurrently using `,c.jsx(n.code,{children:`maxSize`}),` and `,c.jsx(n.code,{children:`mime`}),` settings from `,c.jsx(n.code,{children:`AiConfig`}),`, safely discarding stale results if `,c.jsx(n.code,{children:`reset()`}),` runs in flight and preserving concurrently added items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Resilient Fallbacks & Error Routing`}),` — falls back to `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(n.code,{children:`1280`}),`) for invalid `,c.jsx(n.code,{children:`maxSize`}),` values, skips empty or whitespace-only sources, trims blank `,c.jsx(n.code,{children:`options.mime`}),` back to `,c.jsx(n.code,{children:`image.mime`}),`, and routes `,c.jsx(n.code,{children:`resizeImage`}),` failures through `,c.jsx(n.code,{children:`ErrorCenter`}),` while preserving original items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RFC 2397 Data URL & URL Support`}),` — supports raw base64 strings, case-insensitive `,c.jsx(n.code,{children:`data:`}),` URLs (parsed via `,c.jsx(n.code,{children:`parseAiDataUrl`}),` with parameterized MIME and MIME-less fallback support), and remote HTTP(S) URLs.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: AiConfig`}),` — AI client configuration manager supplying compression options (`,c.jsx(n.code,{children:`maxSize`}),`, `,c.jsx(n.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`image-compression`,children:`Image Compression`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compress(): Promise<this>`}),` — Compresses all accumulated images concurrently using `,c.jsx(n.code,{children:`AiConfig.getCompress()`}),` settings, respects concurrent `,c.jsx(n.code,{children:`reset()`}),` and `,c.jsx(n.code,{children:`add()`}),` calls, and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Compresses a single `,c.jsx(n.code,{children:`AiImageItem`}),` (defaulting `,c.jsx(n.code,{children:`options`}),` to `,c.jsx(n.code,{children:`config.getCompress()`}),`), parses `,c.jsx(n.code,{children:`data:`}),` URL output via `,c.jsx(n.code,{children:`parseAiDataUrl`}),`, and returns the compressed item or falls back to the original item on empty/whitespace output or error.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`inherited-from-aifilesaiimageitem`,children:[`Inherited from `,c.jsx(n.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): AiImageItem[]`}),` — Returns a shallow copy of the accumulated image list with cloned items.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(file: AiImageItem): this`}),` — Appends a cloned image item and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): this`}),` — Clears all accumulated images and returns the current instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toParts(): FilePart[]`}),` — Converts accumulated images into Vercel AI SDK `,c.jsx(n.code,{children:`FilePart[]`}),` blocks.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

const config = new AiConfig({
  compress: { maxSize: 1024, mime: 'image/webp' }
})
const images = new AiImages(config)

images
  .add({ mime: 'image/png', base64: 'iVBORw0KGgo...' })
  .add({ mime: 'image/jpeg', url: 'https://example.com/photo.jpg' })

await images.compress()
const parts = images.toParts()
`})}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — Image MIME type (e.g. `,c.jsx(n.code,{children:`'image/png'`}),`, `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filename?: string`}),` — Optional image file name (preserved across `,c.jsx(n.code,{children:`compress()`}),` and `,c.jsx(n.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64?: string`}),` — Base64-encoded image payload or `,c.jsx(n.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Image URL string.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`maxSize?: number`}),` — Maximum width or height in pixels (defaults to `,c.jsx(n.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime?: string`}),` — Target output MIME type (e.g. `,c.jsx(n.code,{children:`'image/jpeg'`}),`, `,c.jsx(n.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};