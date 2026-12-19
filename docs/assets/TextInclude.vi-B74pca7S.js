import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/Classes/TextInclude - Trợ giúp văn bản và bản địa hóa thành phần`}),`
`,c.jsx(n.h1,{id:`lớp-textinclude`,children:`Lớp TextInclude`}),`
`,c.jsxs(n.p,{children:[`Lớp `,c.jsx(n.code,{children:`TextInclude`}),` trong `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` phân giải các văn bản UI bản địa hóa cho thành phần bằng cách ưu tiên thuộc tính cục bộ của thành phần (đối tượng thường/phản hồi, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter) và dự phòng về kho `,c.jsx(n.code,{children:`TextIncludeInstance`}),` cách ly theo yêu cầu trong `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsx(n.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Hệ thống văn bản thống nhất`}),` — cung cấp 44 getter có kiểu rõ ràng (`,c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),`, v.v.) gắn với thuộc tính `,c.jsx(n.code,{children:`text*`}),` và giá trị mặc định toàn cục.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Cách ly yêu cầu SSR`}),` — ủy quyền trạng thái toàn cục cho `,c.jsx(n.code,{children:`TextIncludeInstance`}),` qua `,c.jsx(n.code,{children:`ServerStorage`}),` (`,c.jsx(n.code,{children:`__ui:text-include-instance__`}),`), ngăn rò rỉ bản dịch giữa các yêu cầu SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Hỗ trợ linh hoạt `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — chấp nhận đối tượng thuộc tính thường/phản hồi, Vue `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter, cùng giá trị văn bản động `,c.jsx(n.code,{children:`() => string`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Bộ nhớ đệm tra cứu thuộc tính riêng`}),` — lưu đệm lười các hàm phân giải trong `,c.jsx(n.code,{children:`this.texts`}),` bằng kiểm tra thuộc tính riêng (`,c.jsx(n.code,{children:`hasKey`}),`), tránh xung đột chuỗi prototype.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsx(n.p,{children:`Khởi tạo lớp trợ giúp văn bản với đối tượng thuộc tính thành phần tùy chọn.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: RefOrNormalOrFunction<Readonly<TextAllPropsInclude> | undefined>`}),` — Đối tượng thuộc tính thành phần, `,c.jsx(n.code,{children:`Ref`}),` hoặc hàm getter.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`TextInclude`}),` — Thực thể trợ giúp văn bản đã khởi tạo.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TextInclude } from '@dxtmisha/constructor'

const text = new TextInclude(props)
const cancelLabel = text.cancel
`})}),`
`,c.jsx(n.h3,{id:`quản-lý-kho-tĩnh`,children:`Quản lý kho tĩnh`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static get list(): ShallowRef<TextList>`}),` — Trả về `,c.jsx(n.code,{children:`ShallowRef<TextList>`}),` phản hồi của `,c.jsx(n.code,{children:`TextIncludeInstance`}),` thuộc yêu cầu hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static getObject(): TextIncludeInstance`}),` — Trả về thực thể `,c.jsx(n.code,{children:`TextIncludeInstance`}),` cách ly theo yêu cầu từ `,c.jsx(n.code,{children:`ServerStorage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`static initText(texts?: Readonly<Partial<TextList>>): void`}),` — Hợp nhất không phá hủy các bản ghi đè văn bản cục bộ vào kho của yêu cầu hiện tại.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`phân-giải-động`,children:`Phân giải động`}),`
`,c.jsx(n.h4,{id:`get`,children:c.jsx(n.code,{children:`get`})}),`
`,c.jsxs(n.p,{children:[`Phân giải chuỗi văn bản theo tên thuộc tính `,c.jsx(n.code,{children:`text*`}),` (ví dụ `,c.jsx(n.code,{children:`'textCancel'`}),`, `,c.jsx(n.code,{children:`'textLoading'`}),`), ưu tiên giá trị thuộc tính cục bộ và dự phòng về kho toàn cục.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`name: keyof TextAllPropsInclude`}),` — Tên thuộc tính văn bản của thành phần (`,c.jsx(n.code,{children:`textActions`}),`, `,c.jsx(n.code,{children:`textCancel`}),`, v.v.).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`string | undefined`}),` — Chuỗi văn bản đã phân giải hoặc `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const label = text.get('textCancel')
`})}),`
`,c.jsx(n.h3,{id:`các-getter-văn-bản-tiêu-chuẩn`,children:`Các getter văn bản tiêu chuẩn`}),`
`,c.jsxs(n.p,{children:[`Toàn bộ 44 thuộc tính văn bản tiêu chuẩn được cung cấp dưới dạng getter chỉ đọc theo thứ tự bảng chữ cái (`,c.jsx(n.code,{children:`text<Name>`}),` -> `,c.jsx(n.code,{children:`<name>`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),`, `,c.jsx(n.code,{children:`am`}),`, `,c.jsx(n.code,{children:`breadcrumb`}),`, `,c.jsx(n.code,{children:`cancel`}),`, `,c.jsx(n.code,{children:`change`}),`, `,c.jsx(n.code,{children:`characterLimit`}),`, `,c.jsx(n.code,{children:`characterRemaining`}),`, `,c.jsx(n.code,{children:`close`}),`, `,c.jsx(n.code,{children:`copiedClipboard`}),`, `,c.jsx(n.code,{children:`crop`}),`, `,c.jsx(n.code,{children:`decrement`}),`, `,c.jsx(n.code,{children:`delete`}),`, `,c.jsx(n.code,{children:`deleteConfirm`}),`, `,c.jsx(n.code,{children:`dropzone`}),`, `,c.jsx(n.code,{children:`edit`}),`, `,c.jsx(n.code,{children:`entriesMatch`}),`, `,c.jsx(n.code,{children:`error`}),`, `,c.jsx(n.code,{children:`first`}),`, `,c.jsx(n.code,{children:`hide`}),`, `,c.jsx(n.code,{children:`increment`}),`, `,c.jsx(n.code,{children:`info`}),`, `,c.jsx(n.code,{children:`invalidPhone`}),`, `,c.jsx(n.code,{children:`last`}),`, `,c.jsx(n.code,{children:`loading`}),`, `,c.jsx(n.code,{children:`loadingFile`}),`, `,c.jsx(n.code,{children:`max`}),`, `,c.jsx(n.code,{children:`min`}),`, `,c.jsx(n.code,{children:`more`}),`, `,c.jsx(n.code,{children:`morePrev`}),`, `,c.jsx(n.code,{children:`next`}),`, `,c.jsx(n.code,{children:`notFound`}),`, `,c.jsx(n.code,{children:`notifications`}),`, `,c.jsx(n.code,{children:`ok`}),`, `,c.jsx(n.code,{children:`page`}),`, `,c.jsx(n.code,{children:`pagination`}),`, `,c.jsx(n.code,{children:`pm`}),`, `,c.jsx(n.code,{children:`previous`}),`, `,c.jsx(n.code,{children:`retry`}),`, `,c.jsx(n.code,{children:`rowsPerPage`}),`, `,c.jsx(n.code,{children:`search`}),`, `,c.jsx(n.code,{children:`show`}),`, `,c.jsx(n.code,{children:`slide`}),`, `,c.jsx(n.code,{children:`symbol`}),`, `,c.jsx(n.code,{children:`uploadSuccess`})]}),`
`]}),`
`,c.jsx(n.h2,{id:`kiến-trúc-tích-hợp-với-lớp-điều-phối`,children:`Kiến trúc tích hợp với lớp điều phối`}),`
`,c.jsxs(n.p,{children:[`Các lớp điều phối đăng ký `,c.jsx(n.code,{children:`TextInclude`}),` qua `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` thay vì gọi `,c.jsx(n.code,{children:`useTranslate`}),` trực tiếp:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TextInclude } from '@dxtmisha/constructor'

export class CustomComponent extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    text: {
      item: TextInclude,
      parameters: () => [this.props]
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};