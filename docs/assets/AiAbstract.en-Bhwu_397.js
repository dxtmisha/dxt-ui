import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/AiAbstract - Abstract AI Base Class`}),`
`,c.jsx(t.h1,{id:`aiabstract-class`,children:`AiAbstract Class`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Internal API.`}),` `,c.jsx(t.code,{children:`AiAbstract`}),` is used inside `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` and is not exported by the package, so it cannot be imported from it.`]}),`
`]}),`
`,c.jsx(t.p,{children:`An abstract base class designed to provide common mechanics for various AI integrations. It handles prompt accumulation, model selection, and provides a unified workflow for receiving responses from different AI providers.`}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Prompt Accumulation`}),` — mechanisms to collect and compose prompt context before sending it to the model.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Model Management`}),` — easy switching between different AI models within the same instance.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Unified Workflow`}),` — a standardized `,c.jsx(t.code,{children:`generate`}),` method that normalizes the process of getting a response.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Image & Content Support`}),` — built-in methods to accumulate images and additional text contents for multimodal models.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — most configuration methods support chaining for a more fluent developer experience.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Implementation Hooks`}),` — clear extension points (`,c.jsx(t.code,{children:`init`}),`, `,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`toImages`}),`, `,c.jsx(t.code,{children:`toContents`}),`) for concrete AI service implementations (e.g., OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Since `,c.jsx(t.code,{children:`AiAbstract`}),` is an abstract class, it cannot be instantiated directly. You should use a concrete implementation (e.g., `,c.jsx(t.code,{children:`AiOpenAI`}),` or `,c.jsx(t.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Constructor Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — The API key for the AI service.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — The initial model identifier (e.g., 'gpt-4o').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: Record<string, any>`}),` — Optional configuration object (defaults to `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Example of a concrete implementation usage
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Adding context
ai.addPrompt('You are a helpful assistant.')
  .addContent('Explain quantum physics in simple terms.')

// Generating response
const response = await ai.generate('Focus on wave-particle duality.')
`})}),`
`,c.jsx(t.h2,{id:`methods`,children:`Methods`}),`
`,c.jsx(t.h3,{id:`information`,children:`Information`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImageList`}),` — Returns the list of accumulated images.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): string[]`}),` — Returns the list of accumulated additional contents.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`configuration-setters`,children:`Configuration (Setters)`}),`
`,c.jsx(t.p,{children:`Methods in this group support chaining.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Sets or switches the API key. Re-initializes the client if it's already active.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Switches the current model for generation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config: Record<string, any>): this`}),` — Sets or updates the configuration object.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Appends a new line to the persistent prompt buffer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — Adds an image to the accumulation list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Adds text content to the accumulation list.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`control`,children:`Control`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — The main method to trigger AI generation. It combines the accumulated prompt and the provided string, then calls the concrete implementation.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — Clears the accumulated image list.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Clears the accumulated contents.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Clears the persistent prompt prefix.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`abstract-methods-implementation`,children:`Abstract Methods (Implementation)`}),`
`,c.jsxs(t.p,{children:[`When extending `,c.jsx(t.code,{children:`AiAbstract`}),`, you must implement the following protected methods:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Handle client initialization, authentication, and transport setup.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): void`}),` — Logic to convert accumulated images to a provider-specific format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): void`}),` — Logic to convert accumulated contents to a provider-specific format.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — The core logic to invoke the specific AI model and return the result as a string.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`types`,children:`Types`}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`An array of `,c.jsx(t.code,{children:`AiImageItem`}),` objects.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Represents an image in base64 format.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — The MIME type of the image (e.g., 'image/png').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — The base64 encoded image data.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};