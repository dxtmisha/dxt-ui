import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/createElement - Создание HTML-элемента`}),`
`,c.jsx(t.h1,{id:`createelement`,children:c.jsx(t.code,{children:`createElement`})}),`
`,c.jsx(t.p,{children:`В браузерном окружении создаёт новый HTML-элемент с указанным тегом и вставляет его в DOM-дерево.`}),`
`,c.jsxs(t.p,{children:[`Функция проверяет наличие DOM-окружения с помощью `,c.jsx(t.code,{children:`isDomRuntime()`}),`. Если код выполняется не в браузере (например, на сервере во время SSR), функция вернёт `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внимание (SSR):`}),` При выполнении на сервере функция всегда возвращает `,c.jsx(t.code,{children:`undefined`}),`. Если вы используете её внутри логики рендеринга компонента, это может привести к ошибкам гидратации. Рекомендуется вызывать эту функцию только в хуках жизненного цикла, которые выполняются на клиенте (например, `,c.jsx(t.code,{children:`onMounted`}),` в Vue или `,c.jsx(t.code,{children:`useEffect`}),` в React).`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — Родительский узел DOM (`,c.jsx(t.code,{children:`Element`}),` или `,c.jsx(t.code,{children:`DocumentFragment`}),`), в который будет вставлен новый узел.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`tagName: string = 'div'`}),` — Строка, определяющая тип создаваемого элемента (по умолчанию `,c.jsx(t.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — Объект с атрибутами и свойствами для элемента (например, `,c.jsx(t.code,{children:`id`}),`, `,c.jsx(t.code,{children:`className`}),`, обработчики событий), или функция-колбэк для тонкой настройки элемента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`referenceElement?: Node | null`}),` — Узел, перед которым будет вставлен новый `,c.jsx(t.code,{children:`element`}),`. Если не передан (или равен `,c.jsx(t.code,{children:`null`}),`), элемент будет добавлен в конец дочерних узлов родителя (`,c.jsx(t.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Функции в значениях объекта `,c.jsx(t.code,{children:`options`}),` вычисляются сразу как фабрики. Если нужно записать саму функцию (например, обработчик события), оберните её в другую функцию: `,c.jsx(t.code,{children:`onclick: () => handler`}),`. В колбэке настройки `,c.jsx(t.code,{children:`options`}),` обработчик можно назначать напрямую: `,c.jsx(t.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`T | undefined`}),` — Созданный HTML-элемент, или `,c.jsx(t.code,{children:`undefined`}),`, если DOM недоступен.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

const container = document.getElementById('app')

// Создание элемента с атрибутами
const btn = createElement(container, 'button', {
  className: 'primary-btn',
  textContent: 'Нажми меня',
  onclick: () => () => alert('Клик!')
})

// Тонкая настройка через функцию
createElement(container, 'span', (el) => {
  el.style.color = 'red'
  el.dataset.customId = '123'
  el.textContent = 'Текст с ошибкой'
})
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};