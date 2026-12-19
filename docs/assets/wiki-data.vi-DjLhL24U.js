import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/1. UI/4. Cấu hình dữ liệu Wiki`}),`
`,c.jsx(n.h1,{id:`cấu-hình-dữ-liệu-wiki`,children:`Cấu hình dữ liệu Wiki`}),`
`,c.jsxs(n.p,{children:[`Để quản lý dữ liệu demo và các đối số Storybook trong một dự án cụ thể (ví dụ: `,c.jsx(n.code,{children:`d1`}),`), tệp `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),` được sử dụng. Tệp này cho phép bạn bổ sung hoặc ghi đè các cài đặt Wiki toàn cầu được định nghĩa trong gói chính `,c.jsx(n.code,{children:`@dxtmisha/wiki`}),`.`]}),`
`,c.jsx(n.h3,{id:`tại-sao-điều-này-lại-cần-thiết`,children:`Tại sao điều này lại cần thiết?`}),`
`,c.jsxs(n.p,{children:[`Tệp `,c.jsx(n.code,{children:`wiki.ts`}),` phục vụ như một điểm cấu hình trung tâm cho:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Ghi đè các giá trị mặc định toàn cầu cho các đối số Storybook (ví dụ: văn bản nút hoặc biểu tượng).`}),`
`,c.jsx(n.li,{children:`Cấu hình danh sách lựa chọn (options) cho các tài nguyên cụ thể của dự án.`}),`
`,c.jsx(n.li,{children:`Thêm dữ liệu demo độc nhất không có trong thư viện cơ sở.`}),`
`]}),`
`,c.jsx(n.h3,{id:`cách-làm-việc-với-tệp`,children:`Cách làm việc với tệp`}),`
`,c.jsxs(n.p,{children:[`Trong mỗi gói thành phần (ví dụ: `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`), tệp `,c.jsx(n.code,{children:`src/wiki/wiki.ts`}),` xuất bản một đối tượng kiểu `,c.jsx(n.code,{children:`StorybookArgsToList`}),`. Đối tượng này nhập dữ liệu `,c.jsx(n.code,{children:`wiki`}),` cơ sở và sửa đổi chúng khi cần thiết.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { StorybookControl, StorybookCategory, type StorybookArgsToList } from '@dxtmisha/wiki'
import { wiki } from '@dxtmisha/wiki/media'

export const wikiD1: StorybookArgsToList = {
  // 1. Kế thừa: Ghi đè đối số hiện có 'image.value'
  'image.value': {
    ...wiki['image.value'],
    options: {
      ...wiki['image.value']?.options,
      value: 'mail-01'
    }
  },

  // 2. Tham số mới: Tạo một thuộc tính hoàn toàn mới
  'my.new.parameter': {
    type: StorybookControl.text,
    options: {
      category: StorybookCategory.technical,
      description: 'Mô tả của một tham số hoàn toàn mới không có trong cơ sở',
      value: 'Giá trị mặc định'
    }
  }
}
`})}),`
`,c.jsx(n.h2,{id:`nguyên-tắc-đặt-tên-khóa`,children:`Nguyên tắc đặt tên khóa`}),`
`,c.jsxs(n.p,{children:[`Việc lựa chọn tên khóa trong đối tượng `,c.jsx(n.code,{children:`wiki`}),` xác định phạm vi áp dụng của các cài đặt:`]}),`
`,c.jsx(n.h4,{id:`thuộc-tính-toàn-cầu`,children:`Thuộc tính toàn cầu`}),`
`,c.jsxs(n.p,{children:[`Nếu khóa chỉ bao gồm tên thuộc tính (ví dụ: `,c.jsx(n.code,{children:`value`}),`, `,c.jsx(n.code,{children:`size`}),`, `,c.jsx(n.code,{children:`text`}),`), các cài đặt được coi là `,c.jsx(n.strong,{children:`toàn cầu`}),` (global). Chúng được tự động áp dụng cho tất cả các thành phần trong hệ thống có thuộc tính đó. Điều này hữu ích để xác định các mô tả hoặc kiểu điều khiển đồng nhất cho toàn bộ thư viện.`]}),`
`,c.jsx(n.h4,{id:`thuộc-tính-cụ-thể`,children:`Thuộc tính cụ thể`}),`
`,c.jsxs(n.p,{children:[`Nếu khóa chứa dấu chấm, nó được hiểu là `,c.jsx(n.code,{children:`[TênThànhPhần].[TênThuộcTính]`}),` (ví dụ: `,c.jsx(n.code,{children:`button.size`}),`, `,c.jsx(n.code,{children:`input.value`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Các cài đặt `,c.jsx(n.strong,{children:`chỉ được áp dụng cho thành phần được chỉ định`}),`.`]}),`
`,c.jsx(n.li,{children:`Các giá trị này được ưu tiên hơn các cài đặt toàn cầu.`}),`
`,c.jsx(n.li,{children:`Cho phép xác định hành vi hoặc giá trị mặc định duy nhất cho một phần tử cụ thể mà không ảnh hưởng đến các phần tử khác.`}),`
`]}),`
`,c.jsx(n.h2,{id:`cấu-trúc-kiểu-dữ-liệu`,children:`Cấu trúc kiểu dữ liệu`}),`
`,c.jsxs(n.p,{children:[`Để cấu hình chính xác tệp `,c.jsx(n.code,{children:`wiki.ts`}),`, điều quan trọng là phải hiểu cấu trúc của các kiểu dữ liệu được sử dụng. Dưới đây là mô tả chi tiết về kiểu `,c.jsx(n.code,{children:`StorybookArgsToList`}),` chính và các thành phần của nó.`]}),`
`,c.jsx(n.h3,{id:`storybookargstolist`,children:c.jsx(n.code,{children:`StorybookArgsToList`})}),`
`,c.jsxs(n.p,{children:[`Đây là một kiểu bản ghi (`,c.jsx(n.code,{children:`Record`}),`) được sử dụng để cấu hình các đối số.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Khóa (Key)`}),`: Tên đối số (chuỗi).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Giá trị (Value)`}),`: Một đối tượng kiểu `,c.jsx(n.code,{children:`StorybookArgsToItem`}),`.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstoitem`,children:c.jsx(n.code,{children:`StorybookArgsToItem`})}),`
`,c.jsx(n.p,{children:`Mô tả cấu hình của một điều khiển Storybook cụ thể.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type: StorybookControl`}),` — xác định kiểu giao diện để điều khiển giá trị (trường văn bản, hộp kiểm, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: StorybookArgsToOptionsByType`}),` — đối tượng cho các cài đặt hành vi và hiển thị nâng cao.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isDemo?: boolean`}),` — chỉ ra rằng tham số này chỉ dành cho mục đích demo.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demo?: any`}),` — dữ liệu demo sẽ được thay thế trong các ví dụ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`demoOptions?: Record<string, any>`}),` — các tùy chọn demo bổ sung cho phần tử.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide?: boolean`}),` — cho phép ẩn tham số khỏi bảng đối số nếu nó thuần túy mang tính kỹ thuật.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`storybookargstooptionsbytype`,children:c.jsx(n.code,{children:`StorybookArgsToOptionsByType`})}),`
`,c.jsx(n.p,{children:`Một đối tượng để cấu hình siêu dữ liệu và các ràng buộc của đối số.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`category?: StorybookCategory`}),` — tên danh mục để nhóm trong bảng (sử dụng các giá trị từ enum `,c.jsx(n.code,{children:`StorybookCategory`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`type?: StorybookControl | string | string[]`}),` — kiểu dữ liệu hoặc kiểu điều khiển đích (ví dụ: `,c.jsx(n.code,{children:`'string'`}),`, `,c.jsx(n.code,{children:`['string', 'File']`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`defaultValue?: string | number | boolean`}),` — giá trị sẽ được hiển thị là "mặc định" trong tài liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: any`}),` — giá trị hiện tại của đối số.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`description?: StorybookArgsToDescription`}),` (`,c.jsx(n.code,{children:`string | Record<string, string>`}),`) — mô tả của thuộc tính. Có thể là một chuỗi hoặc một đối tượng có bản dịch theo ngôn ngữ (`,c.jsx(n.code,{children:`en`}),`, `,c.jsx(n.code,{children:`ru`}),`, `,c.jsx(n.code,{children:`vi`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: (string | number)[] | Record<string, string>`}),` — danh sách các tùy chọn có sẵn để lựa chọn (có liên quan đến kiểu `,c.jsx(n.code,{children:`select`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min?: number`}),` / `,c.jsx(n.code,{children:`max?: number`}),` — giá trị tối thiểu và tối đa cho các điều khiển số.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`order?: number`}),` — chỉ số số để sắp xếp các đối số trong danh sách.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`các-enum`,children:`Các Enum`}),`
`,c.jsx(n.h4,{id:`storybookcontrol`,children:c.jsx(n.code,{children:`StorybookControl`})}),`
`,c.jsx(n.p,{children:`Xác định kiểu hiển thị của điều khiển:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` — trường văn bản.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`string`}),` — trường nhập chuỗi ký tự.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`number`}),` — nhập số.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`boolean`}),` — hộp kiểm (true/false).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`select`}),` — danh sách thả xuống (yêu cầu điền `,c.jsx(n.code,{children:`options`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`array`}),` — nhập mảng giá trị.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`object`}),` — trình chỉnh sửa cho các đối tượng JSON.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`storybookcategory`,children:c.jsx(n.code,{children:`StorybookCategory`})}),`
`,c.jsx(n.p,{children:`Được sử dụng để nhóm các thuộc tính vào các khối logic:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`actions`}),` (`,c.jsx(n.code,{children:`'Actions'`}),`) — hành động và sự kiện.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`adaptive`}),` (`,c.jsx(n.code,{children:`'Adaptive'`}),`) — các tham số về khả năng đáp ứng và căn chỉnh thích ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`aria`}),` (`,c.jsx(n.code,{children:`'ARIA'`}),`) — các thuộc tính trợ năng (ARIA).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`arrow`}),` (`,c.jsx(n.code,{children:`'Arrow'`}),`) — các tham số mũi tên và chỉ hướng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attributes`}),` (`,c.jsx(n.code,{children:`'Attributes'`}),`) — các thuộc tính HTML và thuộc tính hệ thống.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`bars`}),` (`,c.jsx(n.code,{children:`'Bars'`}),`) — các tham số thanh, bảng điều khiển và chỉ báo tiến trình.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`counter`}),` (`,c.jsx(n.code,{children:`'Counter'`}),`) — các tham số bộ đếm và huy hiệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`form`}),` (`,c.jsx(n.code,{children:`'Form'`}),`) — các thuộc tính biểu mẫu và phần tử nhập liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hook`}),` (`,c.jsx(n.code,{children:`'Hook'`}),`) — các tham số hook và hàm composable.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`icon`}),` (`,c.jsx(n.code,{children:`'Icon'`}),`) — các tham số biểu tượng (icon).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`information`}),` (`,c.jsx(n.code,{children:`'Information'`}),`) — các thuộc tính thông tin và chú thích.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mask`}),` (`,c.jsx(n.code,{children:`'Mask'`}),`) — các tham số mặt nạ nhập liệu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`option`}),` (`,c.jsx(n.code,{children:`'Options'`}),`) — các tùy chọn và danh sách lựa chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`search`}),` (`,c.jsx(n.code,{children:`'Search'`}),`) — các tham số tìm kiếm và bộ lọc.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`sort`}),` (`,c.jsx(n.code,{children:`'Sort'`}),`) — các tham số sắp xếp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`status`}),` (`,c.jsx(n.code,{children:`'Status'`}),`) — các trạng thái thành phần (đang tải, lỗi, hoạt động, v.v.).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`style`}),` (`,c.jsx(n.code,{children:`'Styles'`}),`) — các tham số ngoại hình và phong cách.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`technical`}),` (`,c.jsx(n.code,{children:`'Technical'`}),`) — các cài đặt kỹ thuật và nội bộ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`text`}),` (`,c.jsx(n.code,{children:`'Text'`}),`) — các tham số văn bản và kiểu chữ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value`}),` (`,c.jsx(n.code,{children:`'Values'`}),`) — các giá trị chính của thành phần.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};