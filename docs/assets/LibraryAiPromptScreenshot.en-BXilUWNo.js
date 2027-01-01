import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/Classes/LibraryAiPromptScreenshot - Screenshot section of the AI prompt`}),`
`,c.jsx(n.h1,{id:`libraryaipromptscreenshot-class`,children:`LibraryAiPromptScreenshot Class`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`LibraryAiPromptScreenshot`}),` class builds the `,c.jsx(n.strong,{children:`visual reference section`}),` of the AI prompt: it lists screenshot images with their descriptions from `,c.jsx(n.code,{children:`screenshot.json`}),` and copies the HTML and CSS showcase files into the root types directory.`]}),`
`,c.jsx(n.h2,{id:`initialization`,children:`Initialization`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new LibraryAiPromptScreenshot(dir?, projectName?)`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`dir: string[]`}),` — path segments of the package directory.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`projectName: string`}),` — package name used for the target folder, `,c.jsx(n.code,{children:`'none'`}),` by default.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`methods`,children:`Methods`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isScreenshot(): boolean`}),` — whether the screenshot directory exists.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): string | undefined`}),` — returns the markdown section and copies the showcase files.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`example`,children:`Example`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiPromptScreenshot } from '@dxtmisha/scripts'

const screenshot = new LibraryAiPromptScreenshot(['packages', 'd1'], '@dxtmisha/d1')

if (screenshot.isScreenshot()) {
  const section = screenshot.make()
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};