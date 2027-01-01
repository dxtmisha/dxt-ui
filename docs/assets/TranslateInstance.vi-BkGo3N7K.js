import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/functional-basic/Classes/TranslateInstance - Đối tượng dịch`}),`
`,c.jsx(t.h1,{id:`lớp-translateinstance`,children:`Lớp TranslateInstance`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`TranslateInstance`}),` lưu bản dịch và tải văn bản còn thiếu từ `,c.jsx(t.code,{children:`TranslateFile`}),` hoặc API. Mỗi đối tượng có cache và hàng đợi riêng.`]}),`
`,c.jsx(t.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tải theo nhóm`}),` — các mã còn thiếu được gộp với độ trễ `,c.jsx(t.code,{children:`160`}),` ms.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Giữ nguyên mã vùng`}),` — mỗi nhóm giữ ngôn ngữ, khu vực và đường dẫn API ban đầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Thử lại sau lỗi`}),` — phản hồi không thành công không được cache; lần gọi sau có thể tải lại.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.p,{children:c.jsx(t.code,{children:`new TranslateInstance(url?, propsName?, files?)`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string = '/api/translate'`}),` — đường dẫn API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`propsName: string = 'list'`}),` — thuộc tính yêu cầu chứa các mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`files: TranslateFile = new TranslateFile()`}),` — trình tải và nguồn cung cấp mã vùng.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import {TranslateFile, TranslateInstance} from '@dxtmisha/functional-basic'

const files = new TranslateFile({
  en: async () => ({greeting: 'Hello, %d!'})
}, 'en-US', 'en')
const translate = new TranslateInstance('/api/translate', 'list', files)
await translate.add('greeting')
const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`lấy-bản-dịch`,children:`Lấy bản dịch`}),`
`,c.jsx(t.h4,{id:`get`,children:c.jsx(t.code,{children:`get`})}),`
`,c.jsx(t.p,{children:`Trả về văn bản đã cache hoặc chờ tải. Nếu chưa có bản dịch, trả về mã.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — mã bản dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — giá trị cho `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<string>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = await translate.get('greeting', ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getsync`,children:c.jsx(t.code,{children:`getSync`})}),`
`,c.jsx(t.p,{children:`Chỉ đọc cache hiện tại, không tải dữ liệu.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`name: string`}),` — mã bản dịch.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — khi thiếu văn bản, `,c.jsx(t.code,{children:`true`}),` trả về một dấu cách, `,c.jsx(t.code,{children:`false`}),` trả về mã.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`replacement?: string[] | Record<string, string | number>`}),` — giá trị cho `,c.jsx(t.code,{children:`applyTemplate`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`string`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const text = translate.getSync('greeting', false, ['World'])
`})}),`
`,c.jsx(t.h4,{id:`getlist`,children:c.jsx(t.code,{children:`getList`})}),`
`,c.jsxs(t.p,{children:[`Lấy văn bản bất đồng bộ. Khóa kết quả là mã, kể cả với phần tử `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — các mã hoặc mảng `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<TranslateList<T>>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = await translate.getList(['save', ['greeting', 'World']])
`})}),`
`,c.jsx(t.h4,{id:`getlistsync`,children:c.jsx(t.code,{children:`getListSync`})}),`
`,c.jsx(t.p,{children:`Đọc danh sách từ cache; danh sách rỗng trả về đối tượng rỗng.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: T extends TranslateCode[]`}),` — các mã hoặc mảng `,c.jsx(t.code,{children:`[code, ...replacement]`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean = false`}),` — khi thiếu văn bản, `,c.jsx(t.code,{children:`true`}),` trả về một dấu cách, `,c.jsx(t.code,{children:`false`}),` trả về mã.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`TranslateList<T>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const texts = translate.getListSync(['save', 'cancel'], true)
`})}),`
`,c.jsx(t.h3,{id:`thêm-dữ-liệu`,children:`Thêm dữ liệu`}),`
`,c.jsx(t.h4,{id:`add`,children:c.jsx(t.code,{children:`add`})}),`
`,c.jsx(t.p,{children:`Đưa mã còn thiếu vào hàng đợi và hoàn tất sau khi nhóm được xử lý.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`names: string | string[]`}),` — các mã cần tải.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.add(['save', 'cancel'])
`})}),`
`,c.jsx(t.h4,{id:`addnormalorsync`,children:c.jsx(t.code,{children:`addNormalOrSync`})}),`
`,c.jsx(t.p,{children:`Ghi văn bản được cung cấp trên localhost; ở môi trường khác, yêu cầu mã còn thiếu từ API/tập tin.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — văn bản theo mã.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`Promise<void>`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await translate.addNormalOrSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsync`,children:c.jsx(t.code,{children:`addSync`})}),`
`,c.jsx(t.p,{children:`Ghi chuỗi không rỗng cho khu vực hiện tại, thay thế giá trị đã có.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, string>`}),` — văn bản theo mã.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSync({ save: 'Save' })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbyfile`,children:c.jsx(t.code,{children:`addSyncByFile`})}),`
`,c.jsxs(t.p,{children:[`Đăng ký trình tải tập tin qua `,c.jsx(t.code,{children:`TranslateFile.add()`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: TranslateDataFile`}),` — trình tải theo mã vùng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByFile({ en: async () => ({ save: 'Save' }) })
`})}),`
`,c.jsx(t.h4,{id:`addsyncbylocation`,children:c.jsx(t.code,{children:`addSyncByLocation`})}),`
`,c.jsxs(t.p,{children:[`Thêm khóa còn thiếu từ từ điển khu vực, ngôn ngữ và `,c.jsx(t.code,{children:`global`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: Record<string, Record<string, string>>`}),` — từ điển theo mã vùng.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`void`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`translate.addSyncByLocation({ en: { save: 'Save' } })
`})}),`
`,c.jsx(t.h3,{id:`cấu-hình`,children:`Cấu hình`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setUrl(url: string): this`}),` — đặt đường dẫn API.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setPropsName(name: string): this`}),` — đặt thuộc tính yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setReadApi(value: boolean): this`}),` — bật hoặc tắt tải qua API; trình tải tập tin vẫn hoạt động.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateCode = string | string[]`}),` — mã hoặc mã kèm giá trị thay thế theo vị trí.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateList<T>`}),` — đối tượng chuỗi được lập chỉ mục bằng các mã yêu cầu.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`TranslateDataFile`}),` — hàm trả về `,c.jsx(t.code,{children:`Promise<Record<string, string>>`}),`, lập chỉ mục theo mã vùng.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`tải-và-cache`,children:`Tải và cache`}),`
`,c.jsxs(t.p,{children:[`Cache được đọc theo thứ tự khu vực → ngôn ngữ → `,c.jsx(t.code,{children:`global`}),`; văn bản rỗng được coi là chưa có. Từ điển thành công nhưng thiếu mã yêu cầu sẽ ghi nhận sự thiếu đó để tránh tải lặp. Lỗi API hoặc yêu cầu bị từ chối không tạo mục này; lỗi được gửi đến `,c.jsx(t.code,{children:`ErrorCenter`}),` và `,c.jsx(t.code,{children:`get()`}),` hiện tại trả về mã.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`get()`}),` không bắt đầu tải trên localhost. Gọi `,c.jsx(t.code,{children:`add()`}),` trực tiếp sẽ xử lý theo nhóm và có thể tải tập tin. `,c.jsx(t.code,{children:`getSync()`}),` và `,c.jsx(t.code,{children:`getListSync()`}),` luôn đọc cache. Phép thay thế trả về chuỗi không mã hóa HTML.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};