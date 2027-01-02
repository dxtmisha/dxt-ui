import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/scripts/7. Commands/dxt-screenshot - Dev Server Screenshot Capturer`}),`
`,c.jsx(t.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(t.p,{children:[`The `,c.jsx(t.code,{children:`dxt-screenshot`}),` command automates visual capturing of UI layout pages. It spawns the project's development server, launches a headless browser, takes a high-resolution screenshot of the page, and extracts its static HTML and CSS code.`]}),`
`,c.jsx(t.h2,{id:`key-features`,children:`Key Features`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Automated Server Lifecycle`}),`: Automatically boots the local dev server (`,c.jsx(t.code,{children:`npm run dev`}),`) and terminates it cleanly after capturing.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Headless Browser Screenshot`}),`: Uses Puppeteer via a custom `,c.jsx(t.code,{children:`BrowserItem`}),` wrapper to render pages at high resolution (12000px height by default) and capture a `,c.jsx(t.code,{children:`.webp`}),` snapshot.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Asset Extraction`}),`: Saves the snapshot's raw page structure to `,c.jsx(t.code,{children:`screenshot-code.html`}),` and computed CSS to `,c.jsx(t.code,{children:`screenshot-styles.css`}),` for visual audits.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`how-does-it-work`,children:`How does it work?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Spawn Dev Server`}),`: The script runs `,c.jsx(t.code,{children:`npm run dev`}),` in a background subprocess.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`URL Resolution`}),`: It listens to stdout to detect the local host server address (e.g., `,c.jsx(t.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Capture Page`}),`: Once the URL is resolved, it opens a Puppeteer browser instance and navigates to the URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Export Artifacts`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Takes a full-page screenshot and saves it.`}),`
`,c.jsxs(t.li,{children:[`Extracts page DOM body and writes it to `,c.jsx(t.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Extracts page stylesheets and writes them to `,c.jsx(t.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Teardown`}),`: Terminated dev server subprocess gracefully.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`usage`,children:`Usage`}),`
`,c.jsxs(t.p,{children:[`Run the screenshot capture tool via `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(t.p,{children:[`The resulting capture files will be saved in the `,c.jsx(t.code,{children:`./ai-screenshot/`}),` folder.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};