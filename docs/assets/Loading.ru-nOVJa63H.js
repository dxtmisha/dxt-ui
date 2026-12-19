import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/Loading - Глобальная загрузка`}),`
`,c.jsx(n.h1,{id:`класс-loading`,children:`Класс Loading`}),`
`,c.jsxs(n.p,{children:[`Статичный класс для управления глобальным состоянием загрузки (использует `,c.jsx(n.code,{children:`LoadingInstance`}),`). Использует счётчик: загрузка активна, пока хотя бы один процесс её отображает. Оповещает слушателей через кастомное событие `,c.jsx(n.code,{children:`ui-loading`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Счётчик вложенности`}),` — несколько параллельных вызовов `,c.jsx(n.code,{children:`show()`}),` корректно обрабатываются: загрузка скроется только после одинакового числа вызовов `,c.jsx(n.code,{children:`hide()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глобальное событие`}),` — при изменении состояния диспетчеризуется событие `,c.jsx(n.code,{children:`ui-loading`}),` на объекте `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регистрация слушателей`}),` — через `,c.jsx(n.code,{children:`registrationEvent`}),` можно подписаться на изменения состояния из любого компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`управление-состоянием`,children:`Управление состоянием`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(): boolean`}),` — возвращает `,c.jsx(n.code,{children:`true`}),`, если загрузка активна (счётчик > 0).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(): number`}),` — возвращает текущее значение счётчика.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): LoadingInstance`}),` — возвращает изолированный в рамках запроса экземпляр `,c.jsx(n.code,{children:`LoadingInstance`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`show(): void`}),` — увеличивает счётчик на 1, оповещает слушателей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`hide(): void`}),` — уменьшает счётчик на 1. Если счётчик уже 0 — игнорируется.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`подписка-на-события`,children:`Подписка на события`}),`
`,c.jsx(n.h3,{id:`registrationevent`,children:c.jsx(n.code,{children:`registrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Регистрирует слушателя изменений состояния загрузки. Работает через нативное событие `,c.jsx(n.code,{children:`ui-loading`}),` на объекте `,c.jsx(n.code,{children:`window`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — функция-обработчик, получающая `,c.jsx(n.code,{children:`event.detail.loading: boolean`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — DOM-элемент-триггер: при его удалении из DOM слушатель автоматически останавливается.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`unregistrationevent`,children:c.jsx(n.code,{children:`unregistrationEvent`})}),`
`,c.jsxs(n.p,{children:[`Отменяет регистрацию слушателя, добавленного через `,c.jsx(n.code,{children:`registrationEvent`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener: EventListenerDetail<CustomEvent, { loading: boolean }>`}),` — функция-обработчик, которая была использована при регистрации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<HTMLElement> | null`}),` — DOM-элемент, который был использован при регистрации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`loadinginstance`,children:`LoadingInstance`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LoadingInstance`}),` можно использовать для создания отдельного экземпляра для отслеживания загрузки.`]}),`
`,c.jsx(n.h2,{id:`пример`,children:`Пример`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-javascript`,children:`import { Loading } from '@dxtmisha/functional-basic'

Loading.registrationEvent((event) => {
  console.log('Загрузка:', event.detail.loading) // true или false
})

Loading.show()  // счётчик = 1
Loading.show()  // счётчик = 2
Loading.hide()  // счётчик = 1
Loading.hide()  // счётчик = 0 → событие: { loading: false }
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};