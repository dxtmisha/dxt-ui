import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r,t}from"./jsx-runtime-wrd1nktq.js";import{f as e,s}from"./blocks-umuVUz35.js";function o(n){let r={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/sleep - Tạm dừng thực thi`}),`
`,c.jsx(r.h1,{id:`sleep`,children:c.jsx(r.code,{children:`sleep`})}),`
`,c.jsx(r.p,{children:`Tạm dừng thực thi trong một số mili giây nhất định.`}),`
`,c.jsx(r.p,{children:c.jsx(r.strong,{children:`Tham số:`})}),`
`,c.jsxs(r.ul,{children:[`
`,c.jsxs(r.li,{children:[c.jsx(r.code,{children:`ms: number`}),` — Số mili giây để tạm dừng thực thi.`]}),`
`]}),`
`,c.jsxs(r.p,{children:[c.jsx(r.strong,{children:`Trả về:`}),`
`,c.jsx(r.code,{children:`Promise<void>`}),` — Một promise sẽ giải quyết sau khoảng thời gian chờ đã chỉ định.`]}),`
`,c.jsx(r.pre,{children:c.jsx(r.code,{className:`language-typescript`,children:`import { sleep } from '@dxtmisha/functional-basic'

async function performTask() {
  console.log('Bắt đầu công việc')
  // Đợi 2 giây
  await sleep(2000)
  console.log('Công việc tiếp tục sau 2 giây')
}

performTask()
`})})]})}function a(n={}){let{wrapper:r}={...i(),...n.components};return r?c.jsx(r,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=t(),r(),e()})))()}l();export{a as default};