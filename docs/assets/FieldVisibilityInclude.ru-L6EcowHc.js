import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/FieldVisibilityInclude - Менеджер видимости пароля`}),`
`,c.jsx(t.h1,{id:`класс-fieldvisibilityinclude`,children:`Класс FieldVisibilityInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием видимости пароля для компонентов полей ввода. Он хранит изолированный булев флаг (`,c.jsx(t.code,{children:`item`}),`), инициализируемый значением `,c.jsx(t.code,{children:`false`}),` (скрыто по умолчанию), и предоставляет метод `,c.jsx(t.code,{children:`toggle()`}),` с поддержкой цепочки вызовов, который используется в `,c.jsx(t.code,{children:`InputPassword`}),` и `,c.jsx(t.code,{children:`FieldTypeInclude`}),` для показа и скрытия пароля.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное состояние по умолчанию`}),` — инициализирует `,c.jsx(t.code,{children:`item`}),` (`,c.jsx(t.code,{children:`Ref<boolean>`}),`) значением `,c.jsx(t.code,{children:`false`}),`, сохраняя ввод пароля замаскированным до явного переключения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивность Vue 3`}),` — предоставляет `,c.jsx(t.code,{children:`readonly item`}),` как `,c.jsx(t.code,{children:`Ref<boolean>`}),`, благодаря чему вычисляемые свойства (`,c.jsx(t.code,{children:`FieldTypeInclude.item`}),`, `,c.jsx(t.code,{children:`InputPassword.icon`}),`) обновляются автоматически.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка цепочки вызовов`}),` — `,c.jsx(t.code,{children:`toggle()`}),` инвертирует флаг видимости и возвращает `,c.jsx(t.code,{children:`this`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Изоляция и безопасность в SSR`}),` — не использует глобальное состояние модуля и браузерные API, обеспечивая полную изоляцию между запросами SSR.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`readonly item: Ref<boolean>`}),` — Реактивный флаг видимости (`,c.jsx(t.code,{children:`false`}),` — скрыто, `,c.jsx(t.code,{children:`true`}),` — отображается).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`toggle`,children:c.jsx(t.code,{children:`toggle`})}),`
`,c.jsxs(t.p,{children:[`Переключает состояние видимости пароля между `,c.jsx(t.code,{children:`false`}),` и `,c.jsx(t.code,{children:`true`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Параметры:`}),`
Нет.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(t.h2,{id:`архитектура-интеграции`,children:`Архитектура интеграции`}),`
`,c.jsxs(t.p,{children:[`В `,c.jsx(t.code,{children:`Input`}),` и пользовательских оркестраторах полей `,c.jsx(t.code,{children:`FieldVisibilityInclude`}),` регистрируется в `,c.jsx(t.code,{children:`constructorItems`}),` и передаётся одновременно в `,c.jsx(t.code,{children:`FieldTypeInclude`}),` (для переключения атрибута `,c.jsx(t.code,{children:`type`}),` между `,c.jsx(t.code,{children:`'password'`}),` и `,c.jsx(t.code,{children:`'text'`}),`) и в `,c.jsx(t.code,{children:`InputPassword`}),` (для отображения иконки и обработки нажатий):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

export class CustomPasswordInput extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    type: {
      item: FieldTypeInclude,
      parameters: () => [
        this.props,
        () => this.i('visibility')
      ]
    },
    visibility: {
      item: FieldVisibilityInclude
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};