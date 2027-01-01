import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/UrlInstanceAbstract - Lớp cơ sở cho trạng thái trong URL`}),`
`,c.jsx(n.h1,{id:`lớp-urlinstanceabstract`,children:`Lớp UrlInstanceAbstract`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`UrlInstanceAbstract`}),` là `,c.jsx(n.strong,{children:`lớp cơ sở cho trạng thái lưu trong URL`}),`, dùng chung cho phần hash và query. Lớp lưu dữ liệu đã phân tích, báo cho các watcher về khóa đã thay đổi và ghi cập nhật trở lại địa chỉ.`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`dữ-liệu`,children:`Dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — đọc một giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — thay đổi giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — đăng ký theo dõi thay đổi của một khóa.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — hủy đăng ký.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reload(): this`}),` — lần gọi đầu thì khởi tạo, sau đó đọc lại dữ liệu từ URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`destroy(): this`}),` — xóa timer và listener.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điểm-mở-rộng`,children:`Điểm mở rộng`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — phân tích dữ liệu từ URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract update(): this`}),` — ghi dữ liệu vào URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract init(): this`}),` — khởi tạo dữ liệu và listener.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected abstract removeListener(): void`}),` — gỡ listener trên window.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(n.p,{children:`Kế thừa lớp để lưu trạng thái ở phần khác của địa chỉ.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

class MemoryUrl extends UrlInstanceAbstract {
  protected source: Record<string, unknown> = {}

  protected getLocation(): Record<string, unknown> {
    return { ...this.source }
  }

  protected removeListener(): void {}

  protected update(): this {
    this.source = { ...this.getData() }
    return this
  }

  protected init(): this {
    return this.initData()
  }
}

const url = new MemoryUrl().reload()

url.set('page', 2)
url.get('page', 1) // 2
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};