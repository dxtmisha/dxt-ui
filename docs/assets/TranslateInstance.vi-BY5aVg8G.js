import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional-basic/Classes/TranslateInstance - Đối tượng dịch`}),`
`,c.jsx(n.h1,{id:`lớp-translateinstance`,children:`Lớp TranslateInstance`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`TranslateInstance`}),` lưu bản dịch và tải văn bản còn thiếu từ `,c.jsx(n.code,{children:`TranslateFile`}),` hoặc API. Mỗi đối tượng có cache và hàng đợi riêng.`]}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Tải theo nhóm`}),` — các mã còn thiếu được gộp với độ trễ `,c.jsx(n.code,{children:`160`}),` ms.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giữ nguyên mã vùng`}),` — mỗi nhóm giữ ngôn ngữ, khu vực và đường dẫn API ban đầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Thử lại sau lỗi`}),` — phản hồi không thành công không được cache; lần gọi sau có thể tải lại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string = '/api/translate'`}),` — đường dẫn API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`propsName: string = 'list'`}),` — thuộc tính yêu cầu chứa các mã.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`files: TranslateFile = new TranslateFile()`}),` — trình tải và nguồn cung cấp mã vùng.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`lấy-bản-dịch`,children:`Lấy bản dịch`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsx(n.p,{children:`Trả về văn bản đã cache hoặc chờ tải. Nếu chưa có bản dịch, trả về mã.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — mã bản dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — giá trị cho `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getsync`,children:c.jsx(n.code,{children:`getSync`})}),`
`,c.jsx(n.p,{children:`Chỉ đọc cache hiện tại, không tải dữ liệu.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: string`}),` — mã bản dịch.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — khi thiếu văn bản, `,c.jsx(n.code,{children:`true`}),` trả về một dấu cách, `,c.jsx(n.code,{children:`false`}),` trả về mã.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — giá trị cho `,c.jsx(n.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(n.h4,{id:`getlist`,children:c.jsx(n.code,{children:`getList`})}),`
`,c.jsxs(n.p,{children:[`Lấy văn bản bất đồng bộ. Khóa kết quả là mã, kể cả với phần tử `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — các mã hoặc mảng `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(n.h4,{id:`getlistsync`,children:c.jsx(n.code,{children:`getListSync`})}),`
`,c.jsx(n.p,{children:`Đọc danh sách từ cache; danh sách rỗng trả về đối tượng rỗng.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: T extends TranslateCode[]`}),` — các mã hoặc mảng `,c.jsx(n.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`first?: boolean = false`}),` — khi thiếu văn bản, `,c.jsx(n.code,{children:`true`}),` trả về một dấu cách, `,c.jsx(n.code,{children:`false`}),` trả về mã.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(n.h3,{id:`thêm-dữ-liệu`,children:`Thêm dữ liệu`}),`
`,c.jsx(n.h4,{id:`add`,children:c.jsx(n.code,{children:`add`})}),`
`,c.jsx(n.p,{children:`Đưa mã còn thiếu vào hàng đợi và hoàn tất sau khi nhóm được xử lý.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`names: string | string[]`}),` — các mã cần tải.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(n.h4,{id:`addnormalorsync`,children:c.jsx(n.code,{children:`addNormalOrSync`})}),`
`,c.jsx(n.p,{children:`Ghi văn bản được cung cấp trên localhost; ở môi trường khác, yêu cầu mã còn thiếu từ API/tập tin.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — văn bản theo mã.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsync`,children:c.jsx(n.code,{children:`addSync`})}),`
`,c.jsx(n.p,{children:`Ghi chuỗi không rỗng cho khu vực hiện tại, thay thế giá trị đã có.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, string>`}),` — văn bản theo mã.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbyfile`,children:c.jsx(n.code,{children:`addSyncByFile`})}),`
`,c.jsxs(n.p,{children:[`Đăng ký trình tải tập tin qua `,c.jsx(n.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: TranslateDataFile`}),` — trình tải theo mã vùng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(n.h4,{id:`addsyncbylocation`,children:c.jsx(n.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(n.p,{children:[`Thêm khóa còn thiếu từ từ điển khu vực, ngôn ngữ và `,c.jsx(n.code,{children:`global`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: Record<string, Record<string, string>>`}),` — từ điển theo mã vùng.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`void`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(n.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setUrl(url: string): this`}),` — đặt đường dẫn API.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setPropsName(name: string): this`}),` — đặt thuộc tính yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setReadApi(value: boolean): this`}),` — bật hoặc tắt tải qua API; trình tải tập tin vẫn hoạt động.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateCode = string | string[]`}),` — mã hoặc mã kèm giá trị thay thế theo vị trí.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateList<T>`}),` — đối tượng chuỗi được lập chỉ mục bằng các mã yêu cầu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`TranslateDataFile`}),` — hàm trả về `,c.jsx(n.code,{children:`Promise<Record<string, string>>`}),`, lập chỉ mục theo mã vùng.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`tải-và-cache`,children:`Tải và cache`}),`
`,c.jsxs(n.p,{children:[`Cache được đọc theo thứ tự khu vực → ngôn ngữ → `,c.jsx(n.code,{children:`global`}),`; văn bản rỗng được coi là chưa có. Từ điển thành công nhưng thiếu mã yêu cầu sẽ ghi nhận sự thiếu đó để tránh tải lặp. Lỗi API hoặc yêu cầu bị từ chối không tạo mục này; lỗi được gửi đến `,c.jsx(n.code,{children:`ErrorCenter`}),` và `,c.jsx(n.code,{children:`get()`}),` hiện tại trả về mã.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`get()`}),` không bắt đầu tải trên localhost. Gọi `,c.jsx(n.code,{children:`add()`}),` trực tiếp sẽ xử lý theo nhóm và có thể tải tập tin. `,c.jsx(n.code,{children:`getSync()`}),` và `,c.jsx(n.code,{children:`getListSync()`}),` luôn đọc cache. Phép thay thế trả về chuỗi không mã hóa HTML.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};