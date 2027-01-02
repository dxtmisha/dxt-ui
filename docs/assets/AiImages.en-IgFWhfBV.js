import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/ai/Classes/AiImages - Image Attachments & Compression Manager`}),`
`,c.jsx(t.h1,{id:`aiimages-class`,children:`AiImages Class`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`AiImages`}),` class extends `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`}),` to manage accumulated image attachments (`,c.jsx(t.code,{children:`add`}),`, `,c.jsx(t.code,{children:`get`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`toParts`}),`) and adds automatic client-side image compression via `,c.jsx(t.code,{children:`resizeImage`}),` from `,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),` using settings from `,c.jsx(t.code,{children:`AiConfig`}),`.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Extends `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),` — inherits defensive item cloning, `,c.jsx(t.code,{children:`add()`}),`, `,c.jsx(t.code,{children:`get()`}),`, `,c.jsx(t.code,{children:`reset()`}),`, and `,c.jsx(t.code,{children:`toParts()`}),` conversion to Vercel AI SDK `,c.jsx(t.code,{children:`FilePart[]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automatic Batch Compression`}),` — `,c.jsx(t.code,{children:`compress()`}),` resizes all accumulated images concurrently using `,c.jsx(t.code,{children:`maxSize`}),` and `,c.jsx(t.code,{children:`mime`}),` settings from `,c.jsx(t.code,{children:`AiConfig`}),`, safely discarding stale results if `,c.jsx(t.code,{children:`reset()`}),` runs in flight and preserving concurrently added items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Resilient Fallbacks & Error Routing`}),` — falls back to `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE`}),` (`,c.jsx(t.code,{children:`1280`}),`) for invalid `,c.jsx(t.code,{children:`maxSize`}),` values, skips empty or whitespace-only sources, trims blank `,c.jsx(t.code,{children:`options.mime`}),` back to `,c.jsx(t.code,{children:`image.mime`}),`, and routes `,c.jsx(t.code,{children:`resizeImage`}),` failures through `,c.jsx(t.code,{children:`ErrorCenter`}),` while preserving original items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RFC 2397 Data URL & URL Support`}),` — supports raw base64 strings, case-insensitive `,c.jsx(t.code,{children:`data:`}),` URLs (parsed via `,c.jsx(t.code,{children:`parseAiDataUrl`}),` with parameterized MIME and MIME-less fallback support), and remote HTTP(S) URLs.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`constructor`,children:`Constructor`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`new AiImages(config: AiConfig)
`})}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: AiConfig`}),` — AI client configuration manager supplying compression options (`,c.jsx(t.code,{children:`maxSize`}),`, `,c.jsx(t.code,{children:`mime`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`image-compression`,children:`Image Compression`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compress(): Promise<this>`}),` — Compresses all accumulated images concurrently using `,c.jsx(t.code,{children:`AiConfig.getCompress()`}),` settings, respects concurrent `,c.jsx(t.code,{children:`reset()`}),` and `,c.jsx(t.code,{children:`add()`}),` calls, and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`compressItem(image: AiImageItem, options?: AiImageCompressOptions): Promise<AiImageItem>`}),` — Compresses a single `,c.jsx(t.code,{children:`AiImageItem`}),` (defaulting `,c.jsx(t.code,{children:`options`}),` to `,c.jsx(t.code,{children:`config.getCompress()`}),`), parses `,c.jsx(t.code,{children:`data:`}),` URL output via `,c.jsx(t.code,{children:`parseAiDataUrl`}),`, and returns the compressed item or falls back to the original item on empty/whitespace output or error.`]}),`
`]}),`
`,c.jsxs(t.h3,{id:`inherited-from-aifilesaiimageitem`,children:[`Inherited from `,c.jsx(t.code,{children:`AiFiles<AiImageItem>`})]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): AiImageItem[]`}),` — Returns a shallow copy of the accumulated image list with cloned items.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(file: AiImageItem): this`}),` — Appends a cloned image item and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): this`}),` — Clears all accumulated images and returns the current instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toParts(): FilePart[]`}),` — Converts accumulated images into Vercel AI SDK `,c.jsx(t.code,{children:`FilePart[]`}),` blocks.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage-example`,children:`Usage Example`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { AiConfig, AiImages } from '@dxtmisha/ai'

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
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — Image MIME type (e.g. `,c.jsx(t.code,{children:`'image/png'`}),`, `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`filename?: string`}),` — Optional image file name (preserved across `,c.jsx(t.code,{children:`compress()`}),` and `,c.jsx(t.code,{children:`compressItem()`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64?: string`}),` — Base64-encoded image payload or `,c.jsx(t.code,{children:`data:`}),` URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Image URL string.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagecompressoptions`,children:`AiImageCompressOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`maxSize?: number`}),` — Maximum width or height in pixels (defaults to `,c.jsx(t.code,{children:`AI_IMAGE_COMPRESS_MAX_SIZE = 1280`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime?: string`}),` — Target output MIME type (e.g. `,c.jsx(t.code,{children:`'image/jpeg'`}),`, `,c.jsx(t.code,{children:`'image/webp'`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};