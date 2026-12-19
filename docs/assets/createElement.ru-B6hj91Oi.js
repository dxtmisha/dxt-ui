import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/createElement - Создание HTML-элемента`}),`
`,c.jsx(n.h1,{id:`createelement`,children:c.jsx(n.code,{children:`createElement`})}),`
`,c.jsx(n.p,{children:`В браузерном окружении создаёт новый HTML-элемент с указанным тегом и вставляет его в DOM-дерево.`}),`
`,c.jsxs(n.p,{children:[`Функция проверяет наличие DOM-окружения с помощью `,c.jsx(n.code,{children:`isDomRuntime()`}),`. Если код выполняется не в браузере (например, на сервере во время SSR), функция вернёт `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внимание (SSR):`}),` При выполнении на сервере функция всегда возвращает `,c.jsx(n.code,{children:`undefined`}),`. Если вы используете её внутри логики рендеринга компонента, это может привести к ошибкам гидратации. Рекомендуется вызывать эту функцию только в хуках жизненного цикла, которые выполняются на клиенте (например, `,c.jsx(n.code,{children:`onMounted`}),` в Vue или `,c.jsx(n.code,{children:`useEffect`}),` в React).`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`parentElement?: Element | DocumentFragment | null`}),` — Родительский узел DOM (`,c.jsx(n.code,{children:`Element`}),` или `,c.jsx(n.code,{children:`DocumentFragment`}),`), в который будет вставлен новый узел.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`tagName: string = 'div'`}),` — Строка, определяющая тип создаваемого элемента (по умолчанию `,c.jsx(n.code,{children:`'div'`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options?: Partial<T> | Record<string, unknown> | ((element: T) => void) | null`}),` — Объект с атрибутами и свойствами для элемента (например, `,c.jsx(n.code,{children:`id`}),`, `,c.jsx(n.code,{children:`className`}),`, обработчики событий), или функция-колбэк для тонкой настройки элемента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`referenceElement?: Node | null`}),` — Узел, перед которым будет вставлен новый `,c.jsx(n.code,{children:`element`}),`. Если не передан (или равен `,c.jsx(n.code,{children:`null`}),`), элемент будет добавлен в конец дочерних узлов родителя (`,c.jsx(n.code,{children:`appendChild`}),`).`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Функции в значениях объекта `,c.jsx(n.code,{children:`options`}),` вычисляются сразу как фабрики. Если нужно записать саму функцию (например, обработчик события), оберните её в другую функцию: `,c.jsx(n.code,{children:`onclick: () => handler`}),`. В колбэке настройки `,c.jsx(n.code,{children:`options`}),` обработчик можно назначать напрямую: `,c.jsx(n.code,{children:`element.onclick = handler`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`T | undefined`}),` — Созданный HTML-элемент, или `,c.jsx(n.code,{children:`undefined`}),`, если DOM недоступен.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { createElement } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};