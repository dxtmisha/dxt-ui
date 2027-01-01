import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogleLite - Google Gemini AI Integration`}),`
`,c.jsx(n.h1,{id:`aigooglelite-class`,children:`AiGoogleLite Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiGoogleLite`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`A concrete implementation of the `,c.jsx(n.code,{children:`AiAbstract`}),` class for Google's Gemini AI (via the `,c.jsx(n.code,{children:`GoogleGenAI`}),` client). This class provides a streamlined way to interact with Gemini models, handling authentication, context accumulation, and content generation.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Google Gemini Integration`}),` — seamlessly connects to Google's generative AI models.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Multimodal Support`}),` — supports both text and image inputs for generation requests.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Context Accumulation`}),` — inherits a robust mechanics for building complex prompts, including images and multi-part text.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Workflow`}),` — provides a consistent interface for model selection and generation, abstracting away low-level client details.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Initialize the `,c.jsx(n.code,{children:`AiGoogleLite`}),` by providing your API key and a target model ID.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — your Google AI API key.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — the ID of the Gemini model to use (e.g., `,c.jsx(n.code,{children:`'gemini-1.5-flash'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const ai = new AiGoogleLite('YOUR_API_KEY', 'gemini-1.5-flash')

// Set an optional system prompt prefix
ai.addPrompt('You are a technical writer.')

// Generate a response
const response = await ai.generate('Explain the AiGoogleLite class.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — the main entry point for AI interaction. It combines all accumulated context (prefix, images, parts) and performs the request.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — updates the API key and re-initializes the internal client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — switches the active model for subsequent requests.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(n.p,{children:[`These methods allow you to accumulate data before calling `,c.jsx(n.code,{children:`generate()`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — appends a persistent text prefix (useful for system instructions).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — adds a text part to the prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — appends an image (base64) to the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — clears the persistent prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — clears all accumulated text parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — clears all accumulated images.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): string[]`}),` — returns the list of accumulated text parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImageList`}),` — returns the list of accumulated images.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Represents an image for multimodal requests.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — the MIME type of the image (e.g., `,c.jsx(n.code,{children:`'image/png'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — the image data in base64 format.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`An array of `,c.jsx(n.code,{children:`AiImageItem`}),`.`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};