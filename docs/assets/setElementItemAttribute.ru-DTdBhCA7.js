import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemAttribute - Установка HTML- и ARIA-атрибутов на элементе`}),`
`,c.jsx(n.h1,{id:`setelementitemattribute`,children:c.jsx(n.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(n.p,{children:`Устанавливает, переключает или удаляет HTML- или ARIA-атрибут на DOM-элементе, найденном по селектору или переданном напрямую. Поддерживает логические значения (с автоматическим форматированием по стандарту WAI-ARIA), строки, числа, BigInt и функции-фабрики.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(n.code,{children:`window`}),` (разрешается в `,c.jsx(n.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(n.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`attribute?: string | null`}),` — Имя атрибута для установки или удаления (автоматически нормализуется в `,c.jsx(n.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Значение атрибута (строка, число, BigInt, логическое значение, `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` для удаления) или функция-фабрика.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если атрибут был успешно обработан (установлен или удален), `,c.jsx(n.code,{children:`false`}),`, если элемент или имя атрибута невалидны, либо передан неподдерживаемый тип значения.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.p,{children:[`Функция управляет атрибутами через стандартные методы DOM `,c.jsx(n.code,{children:`setAttribute`}),` и `,c.jsx(n.code,{children:`removeAttribute`}),`:`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Особенности:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализация в kebab-case`}),` — Автоматически преобразует имена атрибутов в `,c.jsx(n.code,{children:`kebab-case`}),` (`,c.jsx(n.code,{children:`dataTestId`}),` -> `,c.jsx(n.code,{children:`data-test-id`}),`, `,c.jsx(n.code,{children:`ariaHidden`}),` -> `,c.jsx(n.code,{children:`aria-hidden`}),`) и отфильтровывает недопустимые символы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Дифференциация ARIA и HTML булевых значений`}),` —`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Атрибуты `,c.jsx(n.code,{children:`aria-*`}),`: логические значения `,c.jsx(n.code,{children:`true`}),` / `,c.jsx(n.code,{children:`false`}),` устанавливаются как строковые литералы `,c.jsx(n.code,{children:`"true"`}),` или `,c.jsx(n.code,{children:`"false"`}),` в соответствии со спецификацией WAI-ARIA.`]}),`
`,c.jsxs(n.li,{children:[`Обычные HTML-атрибуты: значение `,c.jsx(n.code,{children:`true`}),` устанавливает пустой атрибут `,c.jsx(n.code,{children:`""`}),` (например, `,c.jsx(n.code,{children:`disabled=""`}),`), а `,c.jsx(n.code,{children:`false`}),` полностью удаляет атрибут.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка чисел и BigInt`}),` — Целые, дробные, нулевые (`,c.jsx(n.code,{children:`0`}),`), отрицательные числа и `,c.jsx(n.code,{children:`BigInt`}),` сериализуются в строку; невалидные числовые значения (`,c.jsx(n.code,{children:`NaN`}),`, `,c.jsx(n.code,{children:`Infinity`}),`) отклоняются.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Удаление атрибутов`}),` — Передача `,c.jsx(n.code,{children:`null`}),` или `,c.jsx(n.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет атрибут через `,c.jsx(n.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка функций-фабрик`}),` — Значения, переданные в виде функций-геттеров, автоматически вычисляются через `,c.jsx(n.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасность и защита от Prototype Pollution`}),` — Безопасно проверяет `,c.jsx(n.code,{children:`isDomRuntime()`}),` и `,c.jsx(n.code,{children:`'setAttribute' in targetElement`}),`. Манипуляции ведутся строго на уровне атрибутов DOM без модификации прототипов JavaScript-объектов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

// 1. Установка пользовательских data-атрибутов, чисел и BigInt
setElementItemAttribute('#card', 'data-mode', 'dark')
setElementItemAttribute(document.body, 'data-count', 42)
setElementItemAttribute(document.body, 'data-id', 9007199254740993n)

// 2. Установка ARIA-атрибутов (булево значение в "true" / "false")
setElementItemAttribute('#modal', 'aria-hidden', false) // aria-hidden="false"
setElementItemAttribute('#dropdown', 'ariaExpanded', true) // aria-expanded="true"

// 3. Установка стандартных булевых HTML-атрибутов
setElementItemAttribute('#submit-btn', 'disabled', true) // disabled=""
setElementItemAttribute('#submit-btn', 'disabled', false) // атрибут удален

// 4. Удаление атрибутов через null / undefined
setElementItemAttribute('#banner', 'data-loading', null)

// 5. Использование функций-фабрик
setElementItemAttribute('#counter', 'data-time', () => Date.now())
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};