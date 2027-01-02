import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,p:`p`,pre:`pre`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/3. Figma/5. Working with Styles`}),`
`,c.jsx(t.h1,{id:`working-with-styles`,children:`Working with Styles`}),`
`,c.jsx(t.p,{children:`The system for retrieving extended style data enables the transfer of detailed information (CSS, JSON structures, text content) from the Figma canvas to the plugin's interface upon request.`}),`
`,c.jsx(t.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(t.p,{children:`On the plugin code side, you need to initialize a handler that will respond to data requests from the UI.`}),`
`,c.jsx(t.h4,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(t.p,{children:[`Call the `,c.jsx(t.code,{children:`setupFrameStyles()`}),` function once when the plugin starts:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setupFrameStyles } from '@dxtmisha/figma-code'

// Initialize the style request handler
setupFrameStyles()
`})}),`
`,c.jsx(t.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsx(t.p,{children:`Tools for sending style requests and reactively observing the results.`}),`
`,c.jsx(t.h4,{id:`reactive-usage-vue`,children:`Reactive Usage (Vue)`}),`
`,c.jsxs(t.p,{children:[`The recommended way is through the `,c.jsx(t.code,{children:`useFigmaFrameStyles`}),` composable.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { 
  styles, // Computed list of retrieved styles (ComputedRef)
  send    // Method to send a request: send({ ids, children })
} = useFigmaFrameStyles()

// Example of requesting styles for specific nodes
const fetchDetails = () => {
  send({ ids: ['1:10', '1:25'], children: true })
}
`})}),`
`,c.jsx(t.h4,{id:`direct-management-javascript`,children:`Direct Management (JavaScript)`}),`
`,c.jsx(t.p,{children:`If you are not using Vue, you can use the base functions to send a request and subscribe to the response:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sendFrameStyles, fetchFrameStyles } from '@dxtmisha/figma'

// Request styles
sendFrameStyles({ ids: '1:10', children: true })

// Subscribe to receiving data
fetchFrameStyles((data) => {
  console.log('Received style data:', data)
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};