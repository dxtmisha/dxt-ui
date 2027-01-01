import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Functions/Bất đồng bộ & Bộ hẹn giờ/sleep - Tạm dừng thực thi`}),`
`,c.jsx(t.h1,{id:`sleep`,children:c.jsx(t.code,{children:`sleep`})}),`
`,c.jsx(t.p,{children:`Tạm dừng thực thi trong một số mili giây nhất định.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ms: number`}),` — Số mili giây để tạm dừng thực thi.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),`
`,c.jsx(t.code,{children:`Promise<void>`}),` — Một promise sẽ giải quyết sau khoảng thời gian chờ đã chỉ định.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { sleep } from '@dxtmisha/functional-basic'

async function performTask() {
  console.log('Bắt đầu công việc')
  // Đợi 2 giây
  await sleep(2000)
  console.log('Công việc tiếp tục sau 2 giây')
}

performTask()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};