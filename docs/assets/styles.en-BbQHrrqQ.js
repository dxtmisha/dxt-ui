import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h4:`h4`,p:`p`,pre:`pre`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/3. Figma/5. Working with Styles`}),`
`,c.jsx(n.h1,{id:`working-with-styles`,children:`Working with Styles`}),`
`,c.jsx(n.p,{children:`The system for retrieving extended style data enables the transfer of detailed information (CSS, JSON structures, text content) from the Figma canvas to the plugin's interface upon request.`}),`
`,c.jsx(n.h2,{id:`backend-backend--plugincodets`,children:`Backend (Backend / plugin/code.ts)`}),`
`,c.jsx(n.p,{children:`On the plugin code side, you need to initialize a handler that will respond to data requests from the UI.`}),`
`,c.jsx(n.h4,{id:`initialization`,children:`Initialization`}),`
`,c.jsxs(n.p,{children:[`Call the `,c.jsx(n.code,{children:`setupFrameStyles()`}),` function once when the plugin starts:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setupFrameStyles } from '@dxtmisha/figma-code'

// Initialize the style request handler
setupFrameStyles()
`})}),`
`,c.jsx(n.h2,{id:`interface-ui--iframe`,children:`Interface (UI / Iframe)`}),`
`,c.jsx(n.p,{children:`Tools for sending style requests and reactively observing the results.`}),`
`,c.jsx(n.h4,{id:`reactive-usage-vue`,children:`Reactive Usage (Vue)`}),`
`,c.jsxs(n.p,{children:[`The recommended way is through the `,c.jsx(n.code,{children:`useFigmaFrameStyles`}),` composable.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useFigmaFrameStyles } from '@dxtmisha/figma-ref'

const { 
  styles, // Computed list of retrieved styles (ComputedRef)
  send    // Method to send a request: send({ ids, children })
} = useFigmaFrameStyles()

// Example of requesting styles for specific nodes
const fetchDetails = () => {
  send({ ids: ['1:10', '1:25'], children: true })
}
`})}),`
`,c.jsx(n.h4,{id:`direct-management-javascript`,children:`Direct Management (JavaScript)`}),`
`,c.jsx(n.p,{children:`If you are not using Vue, you can use the base functions to send a request and subscribe to the response:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { sendFrameStyles, fetchFrameStyles } from '@dxtmisha/figma'

// Request styles
sendFrameStyles({ ids: '1:10', children: true })

// Subscribe to receiving data
fetchFrameStyles((data) => {
  console.log('Received style data:', data)
})
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};