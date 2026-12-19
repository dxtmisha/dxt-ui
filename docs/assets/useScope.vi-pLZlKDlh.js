import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/vi/functional/Composables/useScope - Phạm vi hiệu ứng`}),`
`,c.jsx(n.h1,{id:`usescope`,children:c.jsx(n.code,{children:`useScope`})}),`
`,c.jsxs(n.p,{children:[`Composable để nắm bắt ngữ cảnh `,c.jsx(n.code,{children:`EffectScope`}),` hiện tại hoặc mục tiêu trong `,c.jsx(n.strong,{children:`Vue 3`}),`, cung cấp các phương thức trợ giúp để xác minh hoạt động và thực thi an toàn các hoạt động đồng bộ và bất đồng bộ.`]}),`
`,c.jsxs(n.p,{children:[`Khi phạm vi dừng hoặc bị hủy (`,c.jsx(n.code,{children:`scope.stop()`}),`), các lệnh thực thi hàm sẽ bị bỏ qua và các tác vụ bất đồng bộ lỗi thời sẽ bị loại bỏ mà không làm thay đổi trạng thái.`]}),`
`,c.jsx(n.h2,{id:`tham-số`,children:`Tham số`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`targetScope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`, mặc định là `,c.jsx(n.code,{children:`getCurrentScope()`}),`) — phạm vi hiệu ứng mục tiêu tùy chọn.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`giá-trị-trả-về`,children:`Giá trị trả về`}),`
`,c.jsxs(n.p,{children:[`Trả về đối tượng `,c.jsx(n.code,{children:`UseScopeItem`}),`:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`scope`}),` (`,c.jsx(n.code,{children:`EffectScope | undefined`}),`) — thể hiện phạm vi hiệu ứng đã chụp.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is()`}),` (`,c.jsx(n.code,{children:`() => boolean`}),`) — trả về `,c.jsx(n.code,{children:`true`}),` nếu phạm vi đang hoạt động hoặc không tồn tại (thực thi không phạm vi), và `,c.jsx(n.code,{children:`false`}),` khi đã dừng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`run<T>(callback: () => T): T | undefined`}),` — thực thi một callback đồng bộ trong phạm vi hiệu ứng nếu có. Trả về `,c.jsx(n.code,{children:`undefined`}),` nếu phạm vi đã dừng.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`runAsync<T>(callback: (isCurrent: () => boolean) => Promise<T> | T): Promise<T | undefined>`}),` — thực thi hoạt động bất đồng bộ. Hủy bỏ kết quả thực thi cũ khi có tác vụ mới bắt đầu hoặc phạm vi dừng lại.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`ví-dụ-sử-dụng`,children:`Ví dụ sử dụng`}),`
`,c.jsx(n.h3,{id:`1-thực-thi-đồng-bộ-trong-phạm-vi-ngữ-cảnh`,children:`1. Thực thi đồng bộ trong phạm vi ngữ cảnh`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { effectScope } from 'vue'
import { useScope } from '@dxtmisha/functional'

const scope = effectScope()
const { is, run } = useScope(scope)

if (is()) {
  run(() => {
    // Được thực thi bên trong scope
  })
}
`})}),`
`,c.jsx(n.h3,{id:`2-bảo-vệ-các-thao-tác-bất-đồng-bộ-khỏi-điều-kiện-tranh-chấp-race-conditions`,children:`2. Bảo vệ các thao tác bất đồng bộ khỏi điều kiện tranh chấp (Race Conditions)`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useScope } from '@dxtmisha/functional'

const { runAsync } = useScope()

async function loadData(query: string) {
  const result = await runAsync(async (isCurrent) => {
    const response = await fetch(\`/api/search?q=\${query}\`)
    const data = await response.json()

    // Kiểm tra xem lần thực thi này có còn hợp lệ không
    if (!isCurrent()) {
      return undefined
    }

    return data
  })

  return result
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};