import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/ApiResponseEmulator - Giả lập phản hồi API cho kiểm thử`}),`
`,c.jsx(t.h1,{id:`lớp-apiresponseemulator`,children:`Lớp ApiResponseEmulator`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`ApiResponseEmulator`}),` là `,c.jsx(t.strong,{children:`registry tĩnh chứa các trình giả lập phản hồi API`}),`, chỉ dùng cho kiểm thử. Mỗi trình giả lập mô tả một endpoint cùng nhiều phản hồi có tên, và có thể đổi phản hồi đang hoạt động khi chạy. Registry được chủ ý dùng chung giữa các request SSR, vì vậy đừng dùng trong môi trường production.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`đăng-ký`,children:`Đăng ký`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(item: ApiResponseEmulatorItem | ApiResponseEmulatorList): void`}),` — thêm trình giả lập; trình có cùng id sẽ bị thay thế.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponse(id: string, code: string, response): boolean`}),` — thêm hoặc ghi đè một phản hồi có tên và kích hoạt nó.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addResponses(id: string, responses: ApiResponseEmulatorResponses): boolean`}),` — thêm hoặc ghi đè nhiều phản hồi có tên.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(id: string): boolean`}),` — xóa trình giả lập và lựa chọn đang hoạt động.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — xóa toàn bộ trình giả lập và lựa chọn.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`phản-hồi-đang-hoạt-động`,children:`Phản hồi đang hoạt động`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponse(id: string, code?: string): boolean`}),` — chọn phản hồi hoạt động; `,c.jsx(t.code,{children:`undefined`}),` bỏ lựa chọn. Trả về `,c.jsx(t.code,{children:`false`}),` nếu trình giả lập hoặc mã không tồn tại.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setResponses(responses: ApiResponseEmulatorActiveMap): boolean`}),` — chọn phản hồi cho nhiều trình giả lập cùng lúc.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetActive(): void`}),` — bỏ các lựa chọn nhưng giữ trình giả lập.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-dữ-liệu`,children:`Đọc dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isActive(): boolean`}),` — có ít nhất một trình giả lập đã đăng ký hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(id: string): boolean`}),` — trình giả lập có tồn tại hay không.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(id: string): ApiResponseEmulatorItem | undefined`}),` — trình giả lập theo id.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getList(): ApiResponseEmulatorList`}),` — tất cả trình giả lập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(id: string): ApiResponseEmulatorInfo | undefined`}),` — bản tóm tắt dạng JSON của một trình giả lập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfoList(): ApiResponseEmulatorInfo[]`}),` — tóm tắt của tất cả trình giả lập.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponse(id: string): ApiResponseItem | undefined`}),` — mục phản hồi kèm hàm phản hồi lười.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getResponseList(): ApiResponseItem[]`}),` — tất cả mục phản hồi.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điều-khiển-từ-trình-duyệt`,children:`Điều khiển từ trình duyệt`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`registerWindow(key?: string): void`}),` — đưa các phương thức điều khiển lên `,c.jsx(t.code,{children:`window`}),` trong môi trường DOM.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ApiMethodItem, ApiResponseEmulator } from '@dxtmisha/functional-basic'

ApiResponseEmulator.add({
  id: 'user',
  emulator: { path: '/api/user', method: ApiMethodItem.get },
  responses: {
    default: { name: 'John' },
    empty: {}
  }
})

// đổi kịch bản
ApiResponseEmulator.setResponse('user', 'empty')

ApiResponseEmulator.resetActive()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};