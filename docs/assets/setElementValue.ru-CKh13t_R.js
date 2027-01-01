import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementValue - Установка значения элемента формы`}),`
`,c.jsx(t.h1,{id:`setelementvalue`,children:c.jsx(t.code,{children:`setElementValue`})}),`
`,c.jsxs(t.p,{children:[`Устанавливает значение на нативном HTML-элементе управления формы, переданном напрямую, найденном по CSS-селектору или сгруппированном в `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`SSR-безопасность`}),`: Сразу возвращает `,c.jsx(t.code,{children:`false`}),` вне DOM-окружения или если `,c.jsx(t.code,{children:`element`}),` равен `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`RadioNodeList`}),`: Рекурсивно применяет значение ко всем `,c.jsx(t.code,{children:`Element`}),` внутри `,c.jsx(t.code,{children:`RadioNodeList`}),` (корректно обрабатывая как группы радиокнопок, так и другие контролы с общим `,c.jsx(t.code,{children:`name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Типы полей ввода`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`checkbox`}),` — присваивает `,c.jsx(t.code,{children:`Boolean(value)`}),` в `,c.jsx(t.code,{children:`checked`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`radio`}),` — устанавливает `,c.jsx(t.code,{children:`checked = true`}),` только если `,c.jsx(t.code,{children:`value`}),` не является `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),` и совпадает с `,c.jsx(t.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file`}),` — записывает `,c.jsx(t.code,{children:`FileList`}),`, `,c.jsx(t.code,{children:`File`}),` или `,c.jsx(t.code,{children:`File[]`}),` через `,c.jsx(t.code,{children:`createFileList`}),` (с учётом `,c.jsx(t.code,{children:`multiple`}),`), очищает `,c.jsx(t.code,{children:`value`}),` в `,c.jsx(t.code,{children:`""`}),` при `,c.jsx(t.code,{children:`""`}),` / `,c.jsx(t.code,{children:`null`}),` / `,c.jsx(t.code,{children:`undefined`}),` / `,c.jsx(t.code,{children:`[]`}),` и безопасно игнорирует строковые пути без исключений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`button`}),`, `,c.jsx(t.code,{children:`submit`}),`, `,c.jsx(t.code,{children:`reset`}),`, `,c.jsx(t.code,{children:`image`}),` — игнорируются (возвращается `,c.jsx(t.code,{children:`false`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Остальные `,c.jsx(t.code,{children:`<input>`}),`, `,c.jsx(t.code,{children:`<textarea>`}),` и `,c.jsx(t.code,{children:`<select>`}),` — безопасно преобразует значение через `,c.jsx(t.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(t.code,{children:`""`}),` для `,c.jsx(t.code,{children:`null`}),`/`,c.jsx(t.code,{children:`undefined`}),`, сохраняя пробелы и безопасно сериализуя объекты).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Целевой DOM-элемент, CSS-селектор или `,c.jsx(t.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`value?: unknown`}),` — Новое устанавливаемое значение.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),`
`,c.jsx(t.code,{children:`boolean`}),` — `,c.jsx(t.code,{children:`true`}),`, если значение хотя бы одного контрола было обновлено, иначе `,c.jsx(t.code,{children:`false`}),`.`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

// Обновление текстовых и числовых полей по селектору или ссылке
setElementValue('#username', 'alice')
setElementValue(countInput, 0)

// Переключение состояния чекбокса
setElementValue(agreeCheckbox, true)

// Обновление группы радиокнопок через RadioNodeList
const tierControls = form.elements.namedItem('tier')
setElementValue(tierControls, 'pro')

// Назначение File и безопасная очистка поля выбора файла
setElementValue(fileInput, new File(['hello'], 'doc.txt', { type: 'text/plain' }))
setElementValue(fileInput, undefined)
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};