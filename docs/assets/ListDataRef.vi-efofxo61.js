import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Classes/ListDataRef - Quản Lý Danh Sách Dữ Liệu`}),`
`,c.jsx(n.h1,{id:`lớp-listdataref`,children:`Lớp ListDataRef`}),`
`,c.jsx(n.p,{children:`Mô hình danh sách phản ứng để chuẩn hóa, xử lý nhóm lồng, lựa chọn, tiêu điểm và tìm kiếm. Cung cấp các dạng computed cấp trên và phẳng mà không kết xuất giao diện hoặc sửa lựa chọn đầu vào.`}),`
`,c.jsx(n.h2,{id:`tính-năng-chính`,children:`Tính năng chính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chuẩn hóa`}),` — nhận mảng nhãn, mảng đối tượng và bản ghi.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Nhóm lồng`}),` — `,c.jsx(n.code,{children:`group`}),` và `,c.jsx(n.code,{children:`menu`}),` duyệt đệ quy qua danh sách con đã lưu.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Trạng thái phản ứng`}),` — ref điều khiển lựa chọn, tiêu điểm, tìm kiếm và giới hạn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`khởi-tạo`,children:`Khởi tạo`}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`constructor( list: RefOrNormal<ListListInput | undefined>, focus?: RefType<ListSelectedItem | undefined>, highlight?: RefType<string | undefined>, highlightLengthStart?: RefType<number | undefined>, filterMode?: RefType<boolean | undefined>, selected?: RefType<ListSelectedList | undefined>, keyValue?: RefType<string | undefined>, keyLabel?: RefType<string | undefined>, lite?: RefType<number | undefined>, min: RefOrNormal<number | string | undefined> = 0, max: RefOrNormal<number | string | undefined> = 9_999_999, parent?: string )`})}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`list: RefOrNormal<ListListInput | undefined>`}),` — Danh sách hoặc bản ghi đầu vào, có thể phản ứng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`focus?: RefType<ListSelectedItem | undefined>`}),` — Ref chỉ mục tiêu điểm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlight?: RefType<string | undefined>`}),` — Ref truy vấn tìm kiếm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightLengthStart?: RefType<number | undefined>`}),` — Ref độ dài tìm kiếm tối thiểu; bỏ qua thì mặc định 2.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`filterMode?: RefType<boolean | undefined>`}),` — Ref chế độ lọc, được sao vào fullData.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selected?: RefType<ListSelectedList | undefined>`}),` — Ref chứa mã được chọn đơn hoặc mảng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyValue?: RefType<string | undefined>`}),` — Ref tên trường giá trị; mặc định value.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`keyLabel?: RefType<string | undefined>`}),` — Ref tên trường nhãn; mặc định label.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`lite?: RefType<number | undefined>`}),` — Ref ngưỡng danh sách rút gọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`min: RefOrNormal<number | string | undefined> = 0`}),` — Mức lựa chọn tối thiểu; mặc định 0.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`max: RefOrNormal<number | string | undefined> = 9_999_999`}),` — Mức lựa chọn tối đa; mặc định 9_999_999.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parent?: string`}),` — Chỉ mục cha hoặc undefined ở cấp gốc.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`hành-vi-và-vòng-đời`,children:`Hành vi và vòng đời`}),`
`,c.jsxs(n.p,{children:[`Chỉ `,c.jsx(n.code,{children:`list`}),`, `,c.jsx(n.code,{children:`min`}),` và `,c.jsx(n.code,{children:`max`}),` nhận giá trị thường hoặc ref; tiêu điểm, tìm kiếm, lựa chọn, tên khóa, ngưỡng lite và chế độ lọc nhận ref. Mảng nhãn dùng vị trí chuỗi làm chỉ mục, vị trí số làm giá trị. Mục đối tượng ưu tiên `,c.jsx(n.code,{children:`index`}),` trực tiếp rồi `,c.jsx(n.code,{children:`value`}),` nguyên thủy. `,c.jsx(n.code,{children:`map`}),` làm phẳng `,c.jsx(n.code,{children:`item`}),`, `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`menu`}),`; `,c.jsx(n.code,{children:`mapItems`}),` chỉ chứa mục lá. Điều hướng vượt biên trở về mục đầu hoặc cuối. Giới hạn ảnh hưởng trạng thái computed; lớp không sửa lựa chọn. Cờ tối thiểu cho biết đã đạt mức tối thiểu. `,c.jsx(n.code,{children:`getFocusItem()`}),` chỉ tìm ở cấp hiện tại. Thay ref danh sách xóa bộ nhớ đệm danh sách con; thay nguồn nhóm tạo lại danh sách con đã lưu. Dùng phạm vi hiệu ứng để dọn watcher danh sách.`]}),`
`,c.jsx(n.h2,{id:`cách-dùng`,children:`Cách dùng`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ListDataRef } from '@dxtmisha/functional'
import { ref } from 'vue'

const selected = /*#__PURE__*/ ref(['a'])
const focus = /*#__PURE__*/ ref('a')
const highlight = /*#__PURE__*/ ref('Ap')
const list = /*#__PURE__*/ new ListDataRef(
  [{ label: 'Apple', value: 'a' }, { label: 'Banana', value: 'b' }],
  focus, highlight, ref(2), ref(false), selected
)
list.selectedNames.value // ['Apple']
list.getSelectedNext() // 'b'
selected.value = ['b']
`})}),`
`,c.jsx(n.h2,{id:`thuộc-tính`,children:`Thuộc tính`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: ComputedRef<ListList>`}),` — Mục đã chuẩn hóa ở cấp hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`liteData: ComputedRef<ListList>`}),` — Mục rút gọn khi vượt ngưỡng lite; ngược lại là dữ liệu chuẩn hóa đầy đủ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullData: ComputedRef<ListDataFull>`}),` — Mục cấp hiện tại thêm focus, highlight, filterMode, selected và disabled. Giá trị disabled trực tiếp được ưu tiên.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`map: ComputedRef<ListList>`}),` — Mục item/group/menu phẳng, giữ tiêu đề nhóm.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mapItems: ComputedRef<ListList>`}),` — Mục lá item từ bản đồ phẳng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`items: ComputedRef<ListList>`}),` — Mục item/group/menu từ bản đồ phẳng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`highlightFirstItem: ComputedRef<number>`}),` — Vị trí khớp đầu trong bản đồ, hoặc -1 khi không khớp hay truy vấn dưới ngưỡng. Tìm trong label, index hoặc search.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelected: ComputedRef<boolean>`}),` — Có ít nhất một lá khớp lựa chọn đầu vào hay không.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMin: ComputedRef<boolean>`}),` — Đúng khi số lựa chọn nhóm hiện tại đạt mức tối thiểu dương.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isSelectedMax: ComputedRef<boolean>`}),` — Đúng khi số lựa chọn nhóm hiện tại đạt mức tối đa dương. Giá trị tối đa falsy dùng giới hạn mặc định.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedList: ComputedRef<ListList>`}),` — Lá được chọn trên toàn bản đồ phẳng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedListInGroup: ComputedRef<ListList>`}),` — Mục được chọn ở cấp hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedNames: ComputedRef<ListNames>`}),` — Nhãn của lá được chọn.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`selectedValues: ComputedRef<Array<ListDataItem['value']>>`}),` — Giá trị của lá được chọn, giữ 0 và false.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`phương-thức`,children:`Phương thức`}),`
`,c.jsx(n.h3,{id:`kiểm-tra-trạng-thái`,children:`Kiểm tra trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isLite(): boolean`}),` — Đúng khi số mục cấp hiện tại vượt ngưỡng lite khác 0.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isFocus(): boolean`}),` — Kiểm tra chỉ mục tiêu điểm trong bản đồ phẳng.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlight(): boolean`}),` — Cho biết tìm kiếm có khớp mục trong bản đồ hay không.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`isHighlightActive(): boolean`}),` — Đúng khi truy vấn ngắn hơn ngưỡng hoặc có ít nhất một kết quả khớp.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`số-lượng-và-giá-trị-trạng-thái`,children:`Số lượng và giá trị trạng thái`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLength(): number`}),` — Trả số mục ở cấp hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByMap(): number`}),` — Trả số mục bản đồ phẳng, gồm nhóm và menu.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLengthByItems(): number`}),` — Trả số item/group/menu trong bản đồ phẳng.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocus(): ListSelectedItem | undefined`}),` — Trả giá trị tiêu điểm đầu vào.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFocusItem(): ListDataItem | undefined`}),` — Chỉ tìm mục tiêu điểm ở cấp hiện tại.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlight(): string | undefined`}),` — Trả văn bản tìm kiếm.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getHighlightLengthStart(): number`}),` — Trả ngưỡng độ dài tìm kiếm, mặc định 2.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getSelected(): ListSelectedList | undefined`}),` — Trả lựa chọn đơn hoặc mảng lựa chọn đầu vào.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`tra-cứu`,children:`Tra cứu`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByIndex(index?: string): { key: number, item: ListDataItem } | undefined`}),` — Tra mục trong bản đồ phẳng và trả khóa bản đồ cùng mục.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getItemByKey(key: number): ListDataItem | undefined`}),` — Trả mục tại vị trí bản đồ phẳng hoặc undefined.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getFirstItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Trả mục item/group/menu đầu tiên có cha được truyền.`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`getLastItemByParent(parent: string | undefined): ListDataItem | undefined`}),` — Trả mục item/group/menu cuối cùng có cha được truyền.`]}),`
`]}),`
`]}),`
`,c.jsx(n.h3,{id:`điều-hướng`,children:`Điều hướng`}),`
`,c.jsx(n.h4,{id:`getselectedbystep`,children:c.jsx(n.code,{children:`getSelectedByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedByStep(step: number): ListSelectedItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Di chuyển từ lá được chọn đầu tiên theo bước truyền vào. Nếu chưa chọn lá, trả chỉ mục lá đầu. Danh sách rỗng trả `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Bước điều hướng có dấu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const index = /*#__PURE__*/ list.getSelectedByStep(1)
`})}),`
`,c.jsx(n.h4,{id:`getselectednext`,children:c.jsx(n.code,{children:`getSelectedNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedNext(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Trả chỉ mục lá kế tiếp so với lựa chọn, có quay vòng ở biên.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedNext()
`})}),`
`,c.jsx(n.h4,{id:`getselectedprev`,children:c.jsx(n.code,{children:`getSelectedPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSelectedPrev(): ListSelectedItem | undefined`})}),`
`,c.jsx(n.p,{children:`Trả chỉ mục lá trước so với lựa chọn, có quay vòng ở biên.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListSelectedItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getSelectedPrev()
`})}),`
`,c.jsx(n.h4,{id:`getitembystep`,children:c.jsx(n.code,{children:`getItemByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemByStep(item: ListDataItem, step: number): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Di chuyển trong bản đồ chỉ chứa lá. Bước dương vượt biên trả lá đầu; bước âm trả lá cuối. Bước 0 giữ mục đã tìm thấy.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Mục danh sách hiện tại.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Bước điều hướng có dấu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const current = /*#__PURE__*/ list.getItemByIndex('a')
const next = current && list.getItemByStep(current.item, 1)
`})}),`
`,c.jsx(n.h4,{id:`getitemnext`,children:c.jsx(n.code,{children:`getItemNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemNext(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Trả mục lá sau một mục, quay về mục đầu khi cần.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Mục hoặc mảng đầu ra theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemNext(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getitemprev`,children:c.jsx(n.code,{children:`getItemPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getItemPrev(item: ListDataItem): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Trả mục lá trước một mục, quay về mục cuối khi cần.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Mục hoặc mảng đầu ra theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getItemPrev(list.data.value[0]!)
`})}),`
`,c.jsx(n.h4,{id:`getindexbystep`,children:c.jsx(n.code,{children:`getIndexByStep`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexByStep(index: string, step: number): ListDataItem | undefined`})}),`
`,c.jsxs(n.p,{children:[`Tra chỉ mục trong bản đồ rồi điều hướng qua lá. Chỉ mục không tồn tại trả `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`step: number`}),` — Bước điều hướng có dấu.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const next = /*#__PURE__*/ list.getIndexByStep('a', 1)
`})}),`
`,c.jsx(n.h4,{id:`getindexnext`,children:c.jsx(n.code,{children:`getIndexNext`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexNext(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Tra chỉ mục rồi trả mục lá kế tiếp.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexNext('a')
`})}),`
`,c.jsx(n.h4,{id:`getindexprev`,children:c.jsx(n.code,{children:`getIndexPrev`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getIndexPrev(index: string): ListDataItem | undefined`})}),`
`,c.jsx(n.p,{children:`Tra chỉ mục rồi trả mục lá trước.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index: string`}),` — Chỉ mục mục hoặc hiệu chỉnh.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataItem | undefined`}),` — Giá trị hoặc đối tượng được yêu cầu theo chữ ký.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const result = /*#__PURE__*/ list.getIndexPrev('a')
`})}),`
`,c.jsx(n.h3,{id:`danh-sách-lồng`,children:`Danh sách lồng`}),`
`,c.jsx(n.h4,{id:`getsublist`,children:c.jsx(n.code,{children:`getSubList`})}),`
`,c.jsx(n.p,{children:c.jsx(n.code,{children:`getSubList(item: ListDataItem): ListDataRef`})}),`
`,c.jsx(n.p,{children:`Trả mô hình con đã lưu, dùng chung ref trạng thái và giới hạn. Tạo lại khi nguồn nhóm thay đổi; cha là chỉ mục nhóm.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Tham số:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: ListDataItem`}),` — Mục hoặc mảng đầu ra theo chữ ký.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Trả về:`}),` `,c.jsx(n.code,{children:`ListDataRef`}),` — Mô hình danh sách con đã lưu.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const grouped = /*#__PURE__*/ new ListDataRef([{ type: 'group', index: 'fruit', label: 'Fruit', value: ['Apple'] }])
const group = grouped.data.value[0]
const children = group && grouped.getSubList(group)
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};