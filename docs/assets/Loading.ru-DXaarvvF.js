import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/Loading - Глобальная загрузка`}),`
`,c.jsx(t.h1,{id:`класс-loading`,children:`Класс Loading`}),`
`,c.jsxs(t.p,{children:[`Статичный класс для управления глобальным состоянием загрузки (использует `,c.jsx(t.code,{children:`LoadingInstance`}),`). Использует счётчик: загрузка активна, пока хотя бы один процесс её отображает. Оповещает слушателей через кастомное событие `,c.jsx(t.code,{children:`ui-loading`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Счётчик вложенности`}),` — несколько параллельных вызовов `,c.jsx(t.code,{children:`show()`}),` корректно обрабатываются: загрузка скроется только после одинакового числа вызовов `,c.jsx(t.code,{children:`hide()`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глобальное событие`}),` — при изменении состояния диспетчеризуется событие `,c.jsx(t.code,{children:`ui-loading`}),` на объекте `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регистрация слушателей`}),` — через `,c.jsx(t.code,{children:`registrationEvent`}),` можно подписаться на изменения состояния из любого компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(): boolean`}),` — возвращает `,c.jsx(t.code,{children:`true`}),`, если загрузка активна (счётчик > 0).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(): number`}),` — возвращает текущее значение счётчика.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): LoadingInstance`}),` — возвращает изолированный в рамках запроса экземпляр `,c.jsx(t.code,{children:`LoadingInstance`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`show(): void`}),` — увеличивает счётчик на 1, оповещает слушателей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`hide(): void`}),` — уменьшает счётчик на 1. Если счётчик уже 0 — игнорируется.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`подписка-на-события`,children:`Подписка на события`}),`
`,c.jsx(t.h3,{id:`registrationevent`,children:c.jsx(t.code,{children:`registrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Регистрирует слушателя изменений состояния загрузки. Работает через нативное событие `,c.jsx(t.code,{children:`ui-loading`}),` на объекте `,c.jsx(t.code,{children:`window`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — функция-обработчик, получающая `,c.jsx(t.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — DOM-элемент-триггер: при его удалении из DOM слушатель автоматически останавливается.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`unregistrationevent`,children:c.jsx(t.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(t.p,{children:[`Отменяет регистрацию слушателя, добавленного через `,c.jsx(t.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — функция-обработчик, которая была использована при регистрации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — DOM-элемент, который был использован при регистрации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LoadingInstance`}),` можно использовать для создания отдельного экземпляра для отслеживания загрузки.`]}),`
`,c.jsx(t.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Загрузка:', event.detail.loading) // true или false
})

Loading.show()  // счётчик = 1
Loading.show()  // счётчик = 2
Loading.hide()  // счётчик = 1
Loading.hide()  // счётчик = 0 → событие: { loading: false }
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};