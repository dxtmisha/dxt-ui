import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/handleShare - Share data via Web Share API`}),`
`,c.jsx(t.h1,{id:`handleshare`,children:c.jsx(t.code,{children:`handleShare`})}),`
`,c.jsxs(t.p,{children:[`Invokes the native sharing mechanism of the device via the Web Share API (`,c.jsx(t.code,{children:`navigator.share`}),`).
Internally verifies support using `,c.jsx(t.code,{children:`isShare()`}),` and `,c.jsx(t.code,{children:`navigator.canShare(data)`}),` before invoking `,c.jsx(t.code,{children:`navigator.share(data)`}),`. Any error thrown during sharing is routed through `,c.jsx(t.code,{children:`ErrorCenter`}),` (`,c.jsx(t.code,{children:`group: 'share'`}),`, `,c.jsx(t.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(t.p,{children:[`Both `,c.jsx(t.code,{children:`share`}),` and `,c.jsx(t.code,{children:`canShare`}),` must be available. Missing data, unsupported APIs, or a payload rejected by `,c.jsx(t.code,{children:`canShare`}),` return `,c.jsx(t.code,{children:`false`}),` without invoking `,c.jsx(t.code,{children:`share`}),`. A rejection from `,c.jsx(t.code,{children:`share`}),`, including user cancellation, is reported to `,c.jsx(t.code,{children:`ErrorCenter`}),` and returns `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Parameters:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data?: ShareData | null`}),` — An object containing data to share (`,c.jsx(t.code,{children:`title`}),`, `,c.jsx(t.code,{children:`text`}),`, `,c.jsx(t.code,{children:`url`}),`, `,c.jsx(t.code,{children:`files`}),`). Safely handles `,c.jsx(t.code,{children:`null`}),` and `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Returns:`}),`
`,c.jsx(t.code,{children:`Promise<boolean>`}),` — `,c.jsx(t.code,{children:`true`}),` if the data was shared successfully, otherwise `,c.jsx(t.code,{children:`false`}),` (if unsupported, invalid, or cancelled/failed).`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

const shareData = {
  title: 'Check out this website!',
  text: 'I found something interesting here.',
  url: 'https://example.com'
}

if (isShare()) {
  const success = await handleShare(shareData)
  
  if (success) {
    console.log('Shared successfully!')
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};