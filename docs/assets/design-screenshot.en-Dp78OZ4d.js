import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/scripts/7. Commands/dxt-screenshot - Dev Server Screenshot Capturer`}),`
`,c.jsx(n.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(n.p,{children:[`The `,c.jsx(n.code,{children:`dxt-screenshot`}),` command automates visual capturing of UI layout pages. It spawns the project's development server, launches a headless browser, takes a high-resolution screenshot of the page, and extracts its static HTML and CSS code.`]}),`
`,c.jsx(n.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Automated Server Lifecycle`}),`: Automatically boots the local dev server (`,c.jsx(n.code,{children:`npm run dev`}),`) and terminates it cleanly after capturing.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Headless Browser Screenshot`}),`: Uses Puppeteer via a custom `,c.jsx(n.code,{children:`BrowserItem`}),` wrapper to render pages at high resolution (12000px height by default) and capture a `,c.jsx(n.code,{children:`.webp`}),` snapshot.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Asset Extraction`}),`: Saves the snapshot's raw page structure to `,c.jsx(n.code,{children:`screenshot-code.html`}),` and computed CSS to `,c.jsx(n.code,{children:`screenshot-styles.css`}),` for visual audits.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Spawn Dev Server`}),`: The script runs `,c.jsx(n.code,{children:`npm run dev`}),` in a background subprocess.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`URL Resolution`}),`: It listens to stdout to detect the local host server address (e.g., `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Capture Page`}),`: Once the URL is resolved, it opens a Puppeteer browser instance and navigates to the URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Export Artifacts`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Takes a full-page screenshot and saves it.`}),`
`,c.jsxs(n.li,{children:[`Extracts page DOM body and writes it to `,c.jsx(n.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Extracts page stylesheets and writes them to `,c.jsx(n.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Teardown`}),`: Terminated dev server subprocess gracefully.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(n.p,{children:[`Run the screenshot capture tool via `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(n.p,{children:[`The resulting capture files will be saved in the `,c.jsx(n.code,{children:`./ai-screenshot/`}),` folder.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};