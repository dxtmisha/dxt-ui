import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/en/functional-basic/Functions/Browser & Web API/handleShare - Share data via Web Share API`}),`
`,c.jsx(n.h1,{id:`handleshare`,children:c.jsx(n.code,{children:`handleShare`})}),`
`,c.jsxs(n.p,{children:[`Invokes the native sharing mechanism of the device via the Web Share API (`,c.jsx(n.code,{children:`navigator.share`}),`).
Internally verifies support using `,c.jsx(n.code,{children:`isShare()`}),` and `,c.jsx(n.code,{children:`navigator.canShare(data)`}),` before invoking `,c.jsx(n.code,{children:`navigator.share(data)`}),`. Any error thrown during sharing is routed through `,c.jsx(n.code,{children:`ErrorCenter`}),` (`,c.jsx(n.code,{children:`group: 'share'`}),`, `,c.jsx(n.code,{children:`code: 'error'`}),`).`]}),`
`,c.jsxs(n.p,{children:[`Both `,c.jsx(n.code,{children:`share`}),` and `,c.jsx(n.code,{children:`canShare`}),` must be available. Missing data, unsupported APIs, or a payload rejected by `,c.jsx(n.code,{children:`canShare`}),` return `,c.jsx(n.code,{children:`false`}),` without invoking `,c.jsx(n.code,{children:`share`}),`. A rejection from `,c.jsx(n.code,{children:`share`}),`, including user cancellation, is reported to `,c.jsx(n.code,{children:`ErrorCenter`}),` and returns `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Parameters:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data?: ShareData | null`}),` — An object containing data to share (`,c.jsx(n.code,{children:`title`}),`, `,c.jsx(n.code,{children:`text`}),`, `,c.jsx(n.code,{children:`url`}),`, `,c.jsx(n.code,{children:`files`}),`). Safely handles `,c.jsx(n.code,{children:`null`}),` and `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Returns:`}),`
`,c.jsx(n.code,{children:`Promise<boolean>`}),` — `,c.jsx(n.code,{children:`true`}),` if the data was shared successfully, otherwise `,c.jsx(n.code,{children:`false`}),` (if unsupported, invalid, or cancelled/failed).`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { handleShare, isShare } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};