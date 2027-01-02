import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/vi/1. UI/Classes/HeadroomElement - Trình quản lý DOM và hình học cuộn`}),`
`,c.jsx(t.h1,{id:`lớp-headroomelement`,children:`Lớp HeadroomElement`}),`
`,c.jsxs(t.p,{children:[`Lớp `,c.jsx(t.code,{children:`HeadroomElement`}),` là `,c.jsx(t.strong,{children:`lớp trợ giúp DOM`}),` trong `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, được sử dụng bởi `,c.jsx(t.code,{children:`HeadroomInclude`}),` và `,c.jsx(t.code,{children:`HeadroomCalculation`}),` để phân giải phần tử đích cuộn hoặc `,c.jsx(t.code,{children:`window`}),`, đo lường hình học phần tử tương đối với vùng chứa cuộn, cũng như cập nhật tối ưu có kiểm tra thay đổi đối với các thuộc tính `,c.jsx(t.code,{children:`data-headroom*`}),` và biến CSS tùy chỉnh.`]}),`
`,c.jsx(t.h2,{id:`các-tính-năng-chính`,children:`Các tính năng chính`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Phân giải đích cuộn linh hoạt`}),` — phân giải `,c.jsx(t.code,{children:`scrollElement`}),` từ chuỗi bộ chọn CSS không rỗng, `,c.jsx(t.code,{children:`HTMLElement`}),`, `,c.jsx(t.code,{children:`Window`}),` hoặc dự phòng về `,c.jsx(t.code,{children:`window`}),` khi bỏ trống, là chuỗi rỗng/chỉ chứa khoảng trắng hoặc không tìm thấy trong DOM.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Tính toán hình học tương đối`}),` — tính `,c.jsx(t.code,{children:`height`}),` và `,c.jsx(t.code,{children:`top`}),` của phần tử tương đối với vùng chứa cuộn đang hoạt động bằng cách trừ đi `,c.jsx(t.code,{children:`getScrollElementTop()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Cập nhật DOM có kiểm tra thay đổi`}),` — bỏ qua các ghi `,c.jsx(t.code,{children:`dataset`}),` dư thừa qua `,c.jsx(t.code,{children:`setElementItemDataset`}),` và bỏ qua việc ghi/xóa biến CSS không đổi qua kiểm tra `,c.jsx(t.code,{children:`getPropertyValue`}),` trên các khung hình cuộn.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Biến CSS Design Token`}),` — cập nhật các thuộc tính CSS tùy chỉnh theo tên thành phần (`,c.jsx(t.code,{children:`--<name>-sys-top`}),`, `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),`, `,c.jsx(t.code,{children:`--<name>-sys-difference`}),`) thông qua `,c.jsx(t.code,{children:`DesignName`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đồng bộ thuộc tính dữ liệu`}),` — quản lý các thuộc tính `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`) và `,c.jsx(t.code,{children:`data-headroom-transform`}),` (ngưỡng dương hoặc xóa bỏ) trên phần tử đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chuỗi gọi phương thức và khả năng mở rộng`}),` — các phương thức cập nhật trả về `,c.jsx(t.code,{children:`this`}),` để nối chuỗi thao tác DOM, còn `,c.jsx(t.code,{children:`protected getDirection()`}),` và `,c.jsx(t.code,{children:`protected getSticky()`}),` cung cấp điểm ghi đè cho lớp con.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Đẳng cấu SSR`}),` — kiểm tra `,c.jsx(t.code,{children:`isDomRuntime()`}),` trước khi dự phòng về `,c.jsx(t.code,{children:`window`}),` hoặc đọc hình học vùng chứa cuộn, trả về `,c.jsx(t.code,{children:`undefined`}),` hoặc các chỉ số bằng `,c.jsx(t.code,{children:`0`}),` trên máy chủ.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(t.h3,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsx(t.p,{children:`Khởi tạo trình trợ giúp DOM cho việc đo lường hình học Headroom và cập nhật phần tử.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props: Readonly<HeadroomPropsInclude>`}),` — Thuộc tính cấu hình headroom đầu vào (`,c.jsx(t.code,{children:`scrollElement`}),`, `,c.jsx(t.code,{children:`disappears`}),`, `,c.jsx(t.code,{children:`transformThreshold`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element: Ref<HTMLElement | undefined>`}),` — Tham chiếu phản hồi Vue tới phần tử HTML headroom đích.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`naming: DesignName`}),` — Trình trợ giúp đặt tên BEM và biến CSS của thành phần.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`HeadroomElement`}),` — Thực thể trình trợ giúp DOM đã khởi tạo.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { DesignName } from '@dxtmisha/functional'
import { HeadroomElement } from '@dxtmisha/constructor'

const element = ref<HTMLElement>()
const naming = new DesignName('d1.headroom')
const headroomElement = new HeadroomElement(
  { disappears: true, transformThreshold: 100 },
  element,
  naming
)
`})}),`
`,c.jsx(t.h3,{id:`thuộc-tính-công-khai`,children:`Thuộc tính công khai`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get eventElement(): ElementOrWindow | undefined`}),` — Phân giải và trả về đích lắng nghe sự kiện cuộn (`,c.jsx(t.code,{children:`Element`}),` hoặc `,c.jsx(t.code,{children:`Window`}),`) qua `,c.jsx(t.code,{children:`getElementOrWindow`}),` khi `,c.jsx(t.code,{children:`scrollElement`}),` được cung cấp và không phải chuỗi rỗng/chỉ chứa khoảng trắng; dự phòng về `,c.jsx(t.code,{children:`window`}),` trong môi trường DOM khi chưa đặt hoặc không tìm thấy; trả về `,c.jsx(t.code,{children:`undefined`}),` ngoài môi trường DOM.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`đọc-phần-tử-và-hình-học`,children:`Đọc phần tử và hình học`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): HTMLElement | undefined`}),` — Trả về phần tử HTML đích hiện tại từ `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getPosition(): HeadroomElementRect`}),` — Trả về `,c.jsx(t.code,{children:`{ height, top }`}),` của phần tử đích tương đối với vùng chứa cuộn, hoặc `,c.jsx(t.code,{children:`{ height: 0, top: 0 }`}),` khi phần tử đích là `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScroll(): number`}),` — Trả về vị trí cuộn dọc hiện tại (`,c.jsx(t.code,{children:`scrollY`}),` cho `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`scrollTop`}),` cho `,c.jsx(t.code,{children:`Element`}),`), hoặc `,c.jsx(t.code,{children:`0`}),` khi không khả dụng.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getScrollElementTop(): number`}),` — Trả về tọa độ đỉnh của vùng chứa cuộn tùy chỉnh theo pixel, hoặc `,c.jsx(t.code,{children:`0`}),` khi cuộn `,c.jsx(t.code,{children:`window`}),`, với đích không có `,c.jsx(t.code,{children:`getBoundingClientRect`}),` hay ngoài môi trường DOM.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`cập-nhật-dom-và-kiểu-dáng`,children:`Cập nhật DOM và kiểu dáng`}),`
`,c.jsx(t.h4,{id:`updatedata`,children:c.jsx(t.code,{children:`updateData`})}),`
`,c.jsxs(t.p,{children:[`Cập nhật các thuộc tính `,c.jsx(t.code,{children:`data-headroom`}),` (`,c.jsx(t.code,{children:`'sticky' | 'none'`}),`), `,c.jsx(t.code,{children:`data-headroom-direction`}),` (`,c.jsx(t.code,{children:`'down' | 'up' | 'none'`}),`) và `,c.jsx(t.code,{children:`data-headroom-transform`}),` (`,c.jsx(t.code,{children:`transformThreshold`}),` dương, hoặc xóa khi `,c.jsx(t.code,{children:`<= 0`}),` hay `,c.jsx(t.code,{children:`NaN`}),`) trên phần tử HTML đích qua `,c.jsx(t.code,{children:`setElementItemDataset`}),`, bỏ qua ghi DOM khi giá trị không đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Các chỉ số cuộn và biến đổi headroom đã tính toán.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomElement`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateData({
  value: 120,
  disappearsValue: -40,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 100,
  transformPercent: 1,
  valueDifference: -20
})
`})}),`
`,c.jsx(t.h4,{id:`updatedisappears`,children:c.jsx(t.code,{children:`updateDisappears`})}),`
`,c.jsxs(t.p,{children:[`Thiết lập hoặc xóa thuộc tính CSS tùy chỉnh `,c.jsx(t.code,{children:`--<name>-sys-top`}),` tùy theo chế độ `,c.jsx(t.code,{children:`props.disappears`}),` có được bật hay không, bỏ qua thao tác ghi và xóa dư thừa khi thuộc tính kiểu nội tuyến không thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disappearsValue: number`}),` — Độ lệch đỉnh đã tính toán theo pixel.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomElement`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateDisappears(-48)
`})}),`
`,c.jsx(t.h4,{id:`updatetransform`,children:c.jsx(t.code,{children:`updateTransform`})}),`
`,c.jsxs(t.p,{children:[`Ghi các thuộc tính CSS tùy chỉnh `,c.jsx(t.code,{children:`--<name>-sys-threshold`}),`, `,c.jsx(t.code,{children:`--<name>-sys-value`}),`, `,c.jsx(t.code,{children:`--<name>-sys-percent`}),` và `,c.jsx(t.code,{children:`--<name>-sys-difference`}),` vào kiểu dáng của phần tử đích chỉ khi giá trị thay đổi.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Tham số:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: Readonly<HeadroomEventItem>`}),` — Các chỉ số cuộn và biến đổi headroom đã tính toán.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Trả về:`}),` `,c.jsx(t.code,{children:`this`}),` — Thực thể `,c.jsx(t.code,{children:`HeadroomElement`}),` hiện tại để nối chuỗi lệnh.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`headroomElement.updateTransform({
  value: 50,
  disappearsValue: 0,
  isSticky: true,
  transformThreshold: 100,
  transformValue: 50,
  transformPercent: 0.5,
  valueDifference: -50
})
`})}),`
`,c.jsx(t.h3,{id:`phương-thức-trợ-giúp-được-bảo-vệ`,children:`Phương thức trợ giúp được bảo vệ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirection(valueDifference: number): 'down' | 'up' | 'none'`}),` — Ánh xạ độ chênh lệch cuộn thành `,c.jsx(t.code,{children:`'down'`}),` (`,c.jsx(t.code,{children:`< 0`}),`), `,c.jsx(t.code,{children:`'up'`}),` (`,c.jsx(t.code,{children:`> 0`}),`) hoặc `,c.jsx(t.code,{children:`'none'`}),` (`,c.jsx(t.code,{children:`0`}),` / `,c.jsx(t.code,{children:`NaN`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getSticky(isSticky: boolean): 'sticky' | 'none'`}),` — Ánh xạ cờ boolean bám dính thành `,c.jsx(t.code,{children:`'sticky'`}),` hoặc `,c.jsx(t.code,{children:`'none'`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`kiểu-dữ-liệu`,children:`Kiểu dữ liệu`}),`
`,c.jsx(t.h3,{id:`headroomelementrect`,children:`HeadroomElementRect`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Chiều cao phần tử theo pixel.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`top: number`}),` — Độ lệch đỉnh phần tử tương đối với vùng chứa cuộn theo pixel.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};