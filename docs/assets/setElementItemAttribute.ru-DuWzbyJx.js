import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementItemAttribute - Установка HTML- и ARIA-атрибутов на элементе`}),`
`,c.jsx(t.h1,{id:`setelementitemattribute`,children:c.jsx(t.code,{children:`setElementItemAttribute`})}),`
`,c.jsx(t.p,{children:`Устанавливает, переключает или удаляет HTML- или ARIA-атрибут на DOM-элементе, найденном по селектору или переданном напрямую. Поддерживает логические значения (с автоматическим форматированием по стандарту WAI-ARIA), строки, числа, BigInt и функции-фабрики.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<E> | null`}),` — Целевой DOM-элемент, объект `,c.jsx(t.code,{children:`window`}),` (разрешается в `,c.jsx(t.code,{children:`document.body`}),`) или CSS-селектор (`,c.jsx(t.code,{children:`E extends ElementOrWindow = HTMLElement`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`attribute?: string | null`}),` — Имя атрибута для установки или удаления (автоматически нормализуется в `,c.jsx(t.code,{children:`kebab-case`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Значение атрибута (строка, число, BigInt, логическое значение, `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` для удаления) или функция-фабрика.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если атрибут был успешно обработан (установлен или удален), `,c.jsx(t.code,{children:`false`}),`, если элемент или имя атрибута невалидны, либо передан неподдерживаемый тип значения.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.p,{children:[`Функция управляет атрибутами через стандартные методы DOM `,c.jsx(t.code,{children:`setAttribute`}),` и `,c.jsx(t.code,{children:`removeAttribute`}),`:`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Особенности:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализация в kebab-case`}),` — Автоматически преобразует имена атрибутов в `,c.jsx(t.code,{children:`kebab-case`}),` (`,c.jsx(t.code,{children:`dataTestId`}),` -> `,c.jsx(t.code,{children:`data-test-id`}),`, `,c.jsx(t.code,{children:`ariaHidden`}),` -> `,c.jsx(t.code,{children:`aria-hidden`}),`) и отфильтровывает недопустимые символы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Дифференциация ARIA и HTML булевых значений`}),` —`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Атрибуты `,c.jsx(t.code,{children:`aria-*`}),`: логические значения `,c.jsx(t.code,{children:`true`}),` / `,c.jsx(t.code,{children:`false`}),` устанавливаются как строковые литералы `,c.jsx(t.code,{children:`"true"`}),` или `,c.jsx(t.code,{children:`"false"`}),` в соответствии со спецификацией WAI-ARIA.`]}),`
`,c.jsxs(t.li,{children:[`Обычные HTML-атрибуты: значение `,c.jsx(t.code,{children:`true`}),` устанавливает пустой атрибут `,c.jsx(t.code,{children:`""`}),` (например, `,c.jsx(t.code,{children:`disabled=""`}),`), а `,c.jsx(t.code,{children:`false`}),` полностью удаляет атрибут.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка чисел и BigInt`}),` — Целые, дробные, нулевые (`,c.jsx(t.code,{children:`0`}),`), отрицательные числа и `,c.jsx(t.code,{children:`BigInt`}),` сериализуются в строку; невалидные числовые значения (`,c.jsx(t.code,{children:`NaN`}),`, `,c.jsx(t.code,{children:`Infinity`}),`) отклоняются.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Удаление атрибутов`}),` — Передача `,c.jsx(t.code,{children:`null`}),` или `,c.jsx(t.code,{children:`undefined`}),` (либо функции, возвращающей их) удаляет атрибут через `,c.jsx(t.code,{children:`removeAttribute`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка функций-фабрик`}),` — Значения, переданные в виде функций-геттеров, автоматически вычисляются через `,c.jsx(t.code,{children:`executeFunction`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасность и защита от Prototype Pollution`}),` — Безопасно проверяет `,c.jsx(t.code,{children:`isDomRuntime()`}),` и `,c.jsx(t.code,{children:`'setAttribute' in targetElement`}),`. Манипуляции ведутся строго на уровне атрибутов DOM без модификации прототипов JavaScript-объектов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementItemAttribute } from '@dxtmisha/functional-basic'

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
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};