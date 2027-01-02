import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiGoogle - Auto-configured Google Gemini AI`}),`
`,c.jsx(t.h1,{id:`aigoogle-class`,children:`AiGoogle Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiGoogle`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`A high-level implementation of the Google Gemini AI integration. The `,c.jsx(t.code,{children:`AiGoogle`}),` class extends `,c.jsx(t.code,{children:`AiGoogleLite`}),` and automatically initializes itself with the API key and model ID specified in the project's configuration files.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Zero-config Initialization`}),` — automatically loads API credentials and model settings from the project environment.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Gemini Powered`}),` — provides access to Google's state-of-the-art generative models.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Inherited Robustness`}),` — includes all features from `,c.jsx(t.code,{children:`AiGoogleLite`}),`, such as multimodal support (text + images) and complex prompt accumulation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Simplified Workflow`}),` — ideal for use within the project's documentation engine where manual configuration is not needed.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Unlike `,c.jsx(t.code,{children:`AiGoogleLite`}),`, the `,c.jsx(t.code,{children:`AiGoogle`}),` class does not require constructor parameters as it pulls settings from `,c.jsx(t.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const ai = new AiGoogle()

// Optionally override the model if needed
ai.setModel('gemini-1.5-pro')

// Generate a response
const response = await ai.generate('Generate a brief description of the project.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — (Inherited) Combines accumulated context and performs the AI generation request.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — (Inherited) Updates the API key and re-initializes the internal client.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — (Inherited) Switches the active model.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — (Inherited) Appends a persistent text prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — (Inherited) Adds a text part to the prompt.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — (Inherited) Appends an image (base64) to the request.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — (Inherited) Clears the persistent prefix.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — (Inherited) Clears accumulated text parts.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — (Inherited) Clears accumulated images.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Represents an image for multimodal requests.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — the MIME type of the image.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — the image data in base64 format.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`An array of `,c.jsx(t.code,{children:`AiImageItem`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};