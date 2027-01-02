import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/Classes/TeleportInclude - Помощник телепортации с поддержкой SSR`}),`
`,c.jsx(t.h1,{id:`класс-teleportinclude`,children:`Класс TeleportInclude`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`TeleportInclude`}),` в пакете `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` управляет определением цели Vue `,c.jsx(t.code,{children:`<Teleport>`}),`, SSR-инъекцией через ключ `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),`, проверкой целевого DOM-узла и рендерингом виртуального узла телепорта для всплывающих компонентов (`,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инъекция цели для SSR`}),` — считывает ключ `,c.jsx(t.code,{children:`__ui-teleport-ssr-body__`}),` при создании внутри `,c.jsx(t.code,{children:`setup`}),` компонента Vue, перенаправляя телепортацию по умолчанию (`,c.jsx(t.code,{children:`'body'`}),`) в общий SSR-контейнер (например, `,c.jsx(t.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасный резервный селектор`}),` — обрезает пробелы и автоматически откатывается к `,c.jsx(t.code,{children:`'body'`}),`, если целевой или внедрённый селектор пуст, состоит из пробелов или равен `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Поддержка `,c.jsx(t.code,{children:`RefOrNormalOrFunction`})]}),` — принимает строки CSS-селекторов, Vue `,c.jsx(t.code,{children:`Ref`}),`/`,c.jsx(t.code,{children:`ComputedRef`}),` и функции-геттеры как для `,c.jsx(t.code,{children:`toDefault`}),`, так и для внедрённой SSR-цели.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасная проверка DOM-элемента`}),` — метод `,c.jsx(t.code,{children:`isTeleportElement()`}),` проверяет совпадение элемента с результатом `,c.jsx(t.code,{children:`domQuerySelector(this.to)`}),`, защищаясь от `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` и исключая ложные срабатывания в SSR.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Недеструктивный рендеринг `,c.jsx(t.code,{children:`<Teleport>`})]}),` — оборачивает непустое содержимое (включая `,c.jsx(t.code,{children:`0`}),`, `,c.jsx(t.code,{children:`'0'`}),` и `,c.jsx(t.code,{children:`'false'`}),`) в VNode `,c.jsx(t.code,{children:`<Teleport>`}),`, поддерживая переопределение `,c.jsx(t.code,{children:`key`}),` и `,c.jsx(t.code,{children:`to`}),` через `,c.jsx(t.code,{children:`props`}),` без затирания значений по умолчанию через `,c.jsx(t.code,{children:`undefined`}),` или пустые строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.h4,{id:`constructor`,children:c.jsx(t.code,{children:`constructor`})}),`
`,c.jsxs(t.p,{children:[`Инициализирует помощник телепортации с необязательным селектором, `,c.jsx(t.code,{children:`Ref`}),` или геттером цели по умолчанию и считывает SSR-цель через Vue `,c.jsx(t.code,{children:`inject`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Селектор, `,c.jsx(t.code,{children:`Ref`}),` или геттер цели телепортации по умолчанию (по умолчанию `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`TeleportInclude`}),` — Инициализированный экземпляр помощника телепортации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(t.h3,{id:`определение-цели-и-проверки`,children:`Определение цели и проверки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get to(): string`}),` — Возвращает актуальный селектор цели телепортации; если `,c.jsx(t.code,{children:`toDefault`}),` равен `,c.jsx(t.code,{children:`'body'`}),` или пуст, возвращает внедрённую SSR-цель (или `,c.jsx(t.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Возвращает `,c.jsx(t.code,{children:`true`}),`, если `,c.jsx(t.code,{children:`element`}),` задан и совпадает с DOM-элементом, найденным по `,c.jsx(t.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(t.h4,{id:`render`,children:c.jsx(t.code,{children:`render`})}),`
`,c.jsxs(t.p,{children:[`Рендерит VNode Vue `,c.jsx(t.code,{children:`<Teleport>`}),` с содержимым `,c.jsx(t.code,{children:`slotsChildren`}),` при его наличии (`,c.jsx(t.code,{children:`0`}),`, строки, VNode, непустые массивы, объекты слотов), либо возвращает `,c.jsx(t.code,{children:`[]`}),` для пустого/`,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`/`,c.jsx(t.code,{children:`false`}),` содержимого.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Внутреннее содержимое для рендеринга внутри `,c.jsx(t.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`props?: ConstrBind`}),` — Дополнительные свойства для `,c.jsx(t.code,{children:`<Teleport>`}),` (например, `,c.jsx(t.code,{children:`{ disabled: true }`}),`, пользовательский `,c.jsx(t.code,{children:`key`}),` или переопределение `,c.jsx(t.code,{children:`to`}),`). По умолчанию `,c.jsx(t.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`VNode[]`}),` — Массив с VNode `,c.jsx(t.code,{children:`<Teleport>`}),` или пустой массив.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(t.h2,{id:`архитектура-ssr-инъекции`,children:`Архитектура SSR-инъекции`}),`
`,c.jsxs(t.p,{children:[`В приложениях Nitro/SSR (`,c.jsx(t.code,{children:`@dxtmisha/nitro-basic`}),`) функция `,c.jsx(t.code,{children:`uiCreateApp`}),` регистрирует общую цель телепортации через `,c.jsx(t.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Конструкторы всплывающих компонентов подключают `,c.jsx(t.code,{children:`TeleportInclude`}),` в `,c.jsx(t.code,{children:`DesignLogicAbstract.constructorItems`}),` (и при необходимости инициализируют его в `,c.jsx(t.code,{children:`setup()`}),`, чтобы `,c.jsx(t.code,{children:`inject()`}),` захватил контекст приложения):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};