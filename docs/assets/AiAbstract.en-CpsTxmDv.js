import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiAbstract - Abstract AI Base Class`}),`
`,c.jsx(n.h1,{id:`aiabstract-class`,children:`AiAbstract Class`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Internal API.`}),` `,c.jsx(n.code,{children:`AiAbstract`}),` is used inside `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(n.p,{children:`An abstract base class designed to provide common mechanics for various AI integrations. It handles prompt accumulation, model selection, and provides a unified workflow for receiving responses from different AI providers.`}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Prompt Accumulation`}),` — mechanisms to collect and compose prompt context before sending it to the model.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Model Management`}),` — easy switching between different AI models within the same instance.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Unified Workflow`}),` — a standardized `,c.jsx(n.code,{children:`generate`}),` method that normalizes the process of getting a response.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Image & Content Support`}),` — built-in methods to accumulate images and additional text contents for multimodal models.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — most configuration methods support chaining for a more fluent developer experience.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Implementation Hooks`}),` — clear extension points (`,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`toImages`}),`, `,c.jsx(n.code,{children:`toContents`}),`) for concrete AI service implementations (e.g., OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Since `,c.jsx(n.code,{children:`AiAbstract`}),` is an abstract class, it cannot be instantiated directly. You should use a concrete implementation (e.g., `,c.jsx(n.code,{children:`AiOpenAI`}),` or `,c.jsx(n.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — The API key for the AI service.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — The initial model identifier (e.g., 'gpt-4o').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: Record<string, any>`}),` — Optional configuration object (defaults to `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Example of a concrete implementation usage
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Adding context
ai.addPrompt('You are a helpful assistant.')
  .addContent('Explain quantum physics in simple terms.')

// Generating response
const response = await ai.generate('Focus on wave-particle duality.')
`})}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(n.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImageList`}),` — Returns the list of accumulated images.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): string[]`}),` — Returns the list of accumulated additional contents.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsx(n.p,{children:`Methods in this group support chaining.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Sets or switches the API key. Re-initializes the client if it's already active.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Switches the current model for generation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: Record<string, any>): this`}),` — Sets or updates the configuration object.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Appends a new line to the persistent prompt buffer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — Adds an image to the accumulation list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Adds text content to the accumulation list.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — The main method to trigger AI generation. It combines the accumulated prompt and the provided string, then calls the concrete implementation.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — Clears the accumulated image list.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Clears the accumulated contents.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Clears the persistent prompt prefix.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`abstract-methods-implementation`,children:`Abstract Methods (Implementation)`}),`
`,c.jsxs(n.p,{children:[`When extending `,c.jsx(n.code,{children:`AiAbstract`}),`, you must implement the following protected methods:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Handle client initialization, authentication, and transport setup.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): void`}),` — Logic to convert accumulated images to a provider-specific format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): void`}),` — Logic to convert accumulated contents to a provider-specific format.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — The core logic to invoke the specific AI model and return the result as a string.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`types`,children:`Types`}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`An array of `,c.jsx(n.code,{children:`AiImageItem`}),` objects.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Represents an image in base64 format.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — The MIME type of the image (e.g., 'image/png').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — The base64 encoded image data.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};