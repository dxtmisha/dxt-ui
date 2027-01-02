import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/UrlInstanceAbstract - Lớp cơ sở cho trạng thái trong URL`}),`
`,c.jsx(t.h1,{id:`lớp-urlinstanceabstract`,children:`Lớp UrlInstanceAbstract`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`UrlInstanceAbstract`}),` là `,c.jsx(t.strong,{children:`lớp cơ sở cho trạng thái lưu trong URL`}),`, dùng chung cho phần hash và query. Lớp lưu dữ liệu đã phân tích, báo cho các watcher về khóa đã thay đổi và ghi cập nhật trở lại địa chỉ.`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`dữ-liệu`,children:`Dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get<T>(name: string, defaultValue?: T | (() => T)): T`}),` — đọc một giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`set<T>(name: string, callback: T | (() => T)): this`}),` — thay đổi giá trị.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addWatch<T>(name: string, callback: (value: T) => void): this`}),` — đăng ký theo dõi thay đổi của một khóa.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeWatch<T>(name: string, callback: (value: T) => void): this`}),` — hủy đăng ký.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`vòng-đời`,children:`Vòng đời`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reload(): this`}),` — lần gọi đầu thì khởi tạo, sau đó đọc lại dữ liệu từ URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`destroy(): this`}),` — xóa timer và listener.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`điểm-mở-rộng`,children:`Điểm mở rộng`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract getLocation(): Record<string, unknown>`}),` — phân tích dữ liệu từ URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract update(): this`}),` — ghi dữ liệu vào URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract init(): this`}),` — khởi tạo dữ liệu và listener.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected abstract removeListener(): void`}),` — gỡ listener trên window.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`ví-dụ`,children:`Ví dụ`}),`
`,c.jsx(t.p,{children:`Kế thừa lớp để lưu trạng thái ở phần khác của địa chỉ.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { UrlInstanceAbstract } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};