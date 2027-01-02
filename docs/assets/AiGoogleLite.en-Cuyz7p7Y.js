import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleLite - Google Gemini AI Integration`}),`
`,c.jsx(t.h1,{id:`aigooglelite-class`,children:`AiGoogleLite Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiGoogleLite`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A concrete implementation of the `,c.jsx(t.code,{children:`AiAbstract`}),` class for Google's Gemini AI (via the `,c.jsx(t.code,{children:`GoogleGenAI`}),` client). This class provides a streamlined way to interact with Gemini models, handling authentication, context accumulation, and content generation.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Google Gemini Integration`}),` — seamlessly connects to Google's generative AI models.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Multimodal Support`}),` — supports both text and image inputs for generation requests.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Context Accumulation`}),` — inherits a robust mechanics for building complex prompts, including images and multi-part text.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Workflow`}),` — provides a consistent interface for model selection and generation, abstracting away low-level client details.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Initialize the `,c.jsx(t.code,{children:`AiGoogleLite`}),` by providing your API key and a target model ID.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — your Google AI API key.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — the ID of the Gemini model to use (e.g., `,c.jsx(t.code,{children:`'gemini-1.5-flash'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogleLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Set an optional system prompt prefix
ai.addPrompt('You are a technical writer.')

// Generate a response
const response = await ai.generate('Explain the AiGoogleLite class.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — the main entry point for AI interaction. It combines all accumulated context (prefix, images, parts) and performs the request.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — updates the API key and re-initializes the internal client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — switches the active model for subsequent requests.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.p,{children:[`These methods allow you to accumulate data before calling `,c.jsx(t.code,{children:`generate()`}),`:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — appends a persistent text prefix (useful for system instructions).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — adds a text part to the prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — appends an image (base64) to the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — clears the persistent prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — clears all accumulated text parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — clears all accumulated images.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): string[]`}),` — returns the list of accumulated text parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImageList`}),` — returns the list of accumulated images.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Represents an image for multimodal requests.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — the MIME type of the image (e.g., `,c.jsx(t.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — the image data in base64 format.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`An array of `,c.jsx(t.code,{children:`AiImageItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};