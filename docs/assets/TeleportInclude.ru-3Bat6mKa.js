import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/Classes/TeleportInclude - Помощник телепортации с поддержкой SSR`}),`
`,c.jsx(n.h1,{id:`класс-teleportinclude`,children:`Класс TeleportInclude`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`TeleportInclude`}),` в пакете `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` управляет определением цели Vue `,c.jsx(n.code,{children:`<Teleport>`}),`, SSR-инъекцией через ключ `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),`, проверкой целевого DOM-узла и рендерингом виртуального узла телепорта для всплывающих компонентов (`,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`Tooltip`}),`, `,c.jsx(n.code,{children:`Snackbar`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инъекция цели для SSR`}),` — считывает ключ `,c.jsx(n.code,{children:`__ui-teleport-ssr-body__`}),` при создании внутри `,c.jsx(n.code,{children:`setup`}),` компонента Vue, перенаправляя телепортацию по умолчанию (`,c.jsx(n.code,{children:`'body'`}),`) в общий SSR-контейнер (например, `,c.jsx(n.code,{children:`'#teleports'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасный резервный селектор`}),` — обрезает пробелы и автоматически откатывается к `,c.jsx(n.code,{children:`'body'`}),`, если целевой или внедрённый селектор пуст, состоит из пробелов или равен `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Поддержка `,c.jsx(n.code,{children:`RefOrNormalOrFunction`})]}),` — принимает строки CSS-селекторов, Vue `,c.jsx(n.code,{children:`Ref`}),`/`,c.jsx(n.code,{children:`ComputedRef`}),` и функции-геттеры как для `,c.jsx(n.code,{children:`toDefault`}),`, так и для внедрённой SSR-цели.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасная проверка DOM-элемента`}),` — метод `,c.jsx(n.code,{children:`isTeleportElement()`}),` проверяет совпадение элемента с результатом `,c.jsx(n.code,{children:`domQuerySelector(this.to)`}),`, защищаясь от `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` и исключая ложные срабатывания в SSR.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Недеструктивный рендеринг `,c.jsx(n.code,{children:`<Teleport>`})]}),` — оборачивает непустое содержимое (включая `,c.jsx(n.code,{children:`0`}),`, `,c.jsx(n.code,{children:`'0'`}),` и `,c.jsx(n.code,{children:`'false'`}),`) в VNode `,c.jsx(n.code,{children:`<Teleport>`}),`, поддерживая переопределение `,c.jsx(n.code,{children:`key`}),` и `,c.jsx(n.code,{children:`to`}),` через `,c.jsx(n.code,{children:`props`}),` без затирания значений по умолчанию через `,c.jsx(n.code,{children:`undefined`}),` или пустые строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.h4,{id:`constructor`,children:c.jsx(n.code,{children:`constructor`})}),`
`,c.jsxs(n.p,{children:[`Инициализирует помощник телепортации с необязательным селектором, `,c.jsx(n.code,{children:`Ref`}),` или геттером цели по умолчанию и считывает SSR-цель через Vue `,c.jsx(n.code,{children:`inject`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toDefault?: RefOrNormalOrFunction<string | undefined>`}),` — Селектор, `,c.jsx(n.code,{children:`Ref`}),` или геттер цели телепортации по умолчанию (по умолчанию `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`TeleportInclude`}),` — Инициализированный экземпляр помощника телепортации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { TeleportInclude } from '@dxtmisha/constructor'

const teleport = new TeleportInclude('#modals')
`})}),`
`,c.jsx(n.h3,{id:`определение-цели-и-проверки`,children:`Определение цели и проверки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get to(): string`}),` — Возвращает актуальный селектор цели телепортации; если `,c.jsx(n.code,{children:`toDefault`}),` равен `,c.jsx(n.code,{children:`'body'`}),` или пуст, возвращает внедрённую SSR-цель (или `,c.jsx(n.code,{children:`'body'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isTeleportElement(element?: Element | null): boolean`}),` — Возвращает `,c.jsx(n.code,{children:`true`}),`, если `,c.jsx(n.code,{children:`element`}),` задан и совпадает с DOM-элементом, найденным по `,c.jsx(n.code,{children:`domQuerySelector(this.to)`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`рендеринг`,children:`Рендеринг`}),`
`,c.jsx(n.h4,{id:`render`,children:c.jsx(n.code,{children:`render`})}),`
`,c.jsxs(n.p,{children:[`Рендерит VNode Vue `,c.jsx(n.code,{children:`<Teleport>`}),` с содержимым `,c.jsx(n.code,{children:`slotsChildren`}),` при его наличии (`,c.jsx(n.code,{children:`0`}),`, строки, VNode, непустые массивы, объекты слотов), либо возвращает `,c.jsx(n.code,{children:`[]`}),` для пустого/`,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`/`,c.jsx(n.code,{children:`false`}),` содержимого.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`slotsChildren?: RawChildren | RawSlots`}),` — Внутреннее содержимое для рендеринга внутри `,c.jsx(n.code,{children:`<Teleport>`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`props?: ConstrBind`}),` — Дополнительные свойства для `,c.jsx(n.code,{children:`<Teleport>`}),` (например, `,c.jsx(n.code,{children:`{ disabled: true }`}),`, пользовательский `,c.jsx(n.code,{children:`key`}),` или переопределение `,c.jsx(n.code,{children:`to`}),`). По умолчанию `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`VNode[]`}),` — Массив с VNode `,c.jsx(n.code,{children:`<Teleport>`}),` или пустой массив.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const nodes = teleport.render(
  h('div', { class: 'overlay' }, 'Content'),
  { disabled: !isOpen.value }
)
`})}),`
`,c.jsx(n.h2,{id:`архитектура-ssr-инъекции`,children:`Архитектура SSR-инъекции`}),`
`,c.jsxs(n.p,{children:[`В приложениях Nitro/SSR (`,c.jsx(n.code,{children:`@dxtmisha/nitro-basic`}),`) функция `,c.jsx(n.code,{children:`uiCreateApp`}),` регистрирует общую цель телепортации через `,c.jsx(n.code,{children:`app.provide('__ui-teleport-ssr-body__', '#teleports')`}),`. Конструкторы всплывающих компонентов подключают `,c.jsx(n.code,{children:`TeleportInclude`}),` в `,c.jsx(n.code,{children:`DesignLogicAbstract.constructorItems`}),` (и при необходимости инициализируют его в `,c.jsx(n.code,{children:`setup()`}),`, чтобы `,c.jsx(n.code,{children:`inject()`}),` захватил контекст приложения):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { type ConstrItems, DesignLogicAbstract } from '@dxtmisha/functional'
import { TeleportInclude } from '@dxtmisha/constructor'

export class CustomOverlay extends DesignLogicAbstract<...> {
  protected override readonly constructorItems: ConstrItems<CustomConstructors> = {
    teleport: {
      item: TeleportInclude
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};