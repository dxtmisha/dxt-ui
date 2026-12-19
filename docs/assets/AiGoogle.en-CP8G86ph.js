import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/Classes/AiGoogle - Auto-configured Google Gemini AI`}),`
`,c.jsx(n.h1,{id:`aigoogle-class`,children:`AiGoogle Class`}),`
`,c.jsxs(n.p,{children:[`A high-level implementation of the Google Gemini AI integration. The `,c.jsx(n.code,{children:`AiGoogle`}),` class extends `,c.jsx(n.code,{children:`AiGoogleLite`}),` and automatically initializes itself with the API key and model ID specified in the project's configuration files.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Zero-config Initialization`}),` — automatically loads API credentials and model settings from the project environment.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Gemini Powered`}),` — provides access to Google's state-of-the-art generative models.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Inherited Robustness`}),` — includes all features from `,c.jsx(n.code,{children:`AiGoogleLite`}),`, such as multimodal support (text + images) and complex prompt accumulation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Simplified Workflow`}),` — ideal for use within the project's documentation engine where manual configuration is not needed.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Unlike `,c.jsx(n.code,{children:`AiGoogleLite`}),`, the `,c.jsx(n.code,{children:`AiGoogle`}),` class does not require constructor parameters as it pulls settings from `,c.jsx(n.code,{children:`getConfigAi()`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { AiGoogle } from '@dxtmisha/scripts'

const ai = new AiGoogle()

// Optionally override the model if needed
ai.setModel('gemini-1.5-pro')

// Generate a response
const response = await ai.generate('Generate a brief description of the project.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`generation`,children:`Generation`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — (Inherited) Combines accumulated context and performs the AI generation request.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration`,children:`Configuration`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — (Inherited) Updates the API key and re-initializes the internal client.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — (Inherited) Switches the active model.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`context-building`,children:`Context Building`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — (Inherited) Appends a persistent text prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — (Inherited) Adds a text part to the prompt.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — (Inherited) Appends an image (base64) to the request.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — (Inherited) Clears the persistent prefix.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — (Inherited) Clears accumulated text parts.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — (Inherited) Clears accumulated images.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Represents an image for multimodal requests.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — the MIME type of the image.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — the image data in base64 format.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`An array of `,c.jsx(n.code,{children:`AiImageItem`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};