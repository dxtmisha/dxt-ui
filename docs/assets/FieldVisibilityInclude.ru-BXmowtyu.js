import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/FieldVisibilityInclude - Менеджер видимости пароля`}),`
`,c.jsx(n.h1,{id:`класс-fieldvisibilityinclude`,children:`Класс FieldVisibilityInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет реактивным состоянием видимости пароля для компонентов полей ввода. Он хранит изолированный булев флаг (`,c.jsx(n.code,{children:`item`}),`), инициализируемый значением `,c.jsx(n.code,{children:`false`}),` (скрыто по умолчанию), и предоставляет метод `,c.jsx(n.code,{children:`toggle()`}),` с поддержкой цепочки вызовов, который используется в `,c.jsx(n.code,{children:`InputPassword`}),` и `,c.jsx(n.code,{children:`FieldTypeInclude`}),` для показа и скрытия пароля.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное состояние по умолчанию`}),` — инициализирует `,c.jsx(n.code,{children:`item`}),` (`,c.jsx(n.code,{children:`Ref<boolean>`}),`) значением `,c.jsx(n.code,{children:`false`}),`, сохраняя ввод пароля замаскированным до явного переключения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивность Vue 3`}),` — предоставляет `,c.jsx(n.code,{children:`readonly item`}),` как `,c.jsx(n.code,{children:`Ref<boolean>`}),`, благодаря чему вычисляемые свойства (`,c.jsx(n.code,{children:`FieldTypeInclude.item`}),`, `,c.jsx(n.code,{children:`InputPassword.icon`}),`) обновляются автоматически.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка цепочки вызовов`}),` — `,c.jsx(n.code,{children:`toggle()`}),` инвертирует флаг видимости и возвращает `,c.jsx(n.code,{children:`this`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Изоляция и безопасность в SSR`}),` — не использует глобальное состояние модуля и браузерные API, обеспечивая полную изоляцию между запросами SSR.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`свойства`,children:`Свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`readonly item: Ref<boolean>`}),` — Реактивный флаг видимости (`,c.jsx(n.code,{children:`false`}),` — скрыто, `,c.jsx(n.code,{children:`true`}),` — отображается).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`toggle`,children:c.jsx(n.code,{children:`toggle`})}),`
`,c.jsxs(n.p,{children:[`Переключает состояние видимости пароля между `,c.jsx(n.code,{children:`false`}),` и `,c.jsx(n.code,{children:`true`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Параметры:`}),`
Нет.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`}),` — Текущий экземпляр `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` для цепочки вызовов.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { FieldTypeInclude, FieldVisibilityInclude } from '@dxtmisha/constructor'

const visibility = new FieldVisibilityInclude()
const fieldType = new FieldTypeInclude({ type: 'password' }, () => visibility)

fieldType.item // 'password'

visibility.toggle()
fieldType.item // 'text'

visibility.toggle()
fieldType.item // 'password'
`})}),`
`,c.jsx(n.h2,{id:`архитектура-интеграции`,children:`Архитектура интеграции`}),`
`,c.jsxs(n.p,{children:[`В `,c.jsx(n.code,{children:`Input`}),` и пользовательских оркестраторах полей `,c.jsx(n.code,{children:`FieldVisibilityInclude`}),` регистрируется в `,c.jsx(n.code,{children:`constructorItems`}),` и передаётся одновременно в `,c.jsx(n.code,{children:`FieldTypeInclude`}),` (для переключения атрибута `,c.jsx(n.code,{children:`type`}),` между `,c.jsx(n.code,{children:`'password'`}),` и `,c.jsx(n.code,{children:`'text'`}),`) и в `,c.jsx(n.code,{children:`InputPassword`}),` (для отображения иконки и обработки нажатий):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};