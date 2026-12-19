import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Functions/DOM и элементы/setElementValue - Установка значения элемента формы`}),`
`,c.jsx(n.h1,{id:`setelementvalue`,children:c.jsx(n.code,{children:`setElementValue`})}),`
`,c.jsxs(n.p,{children:[`Устанавливает значение на нативном HTML-элементе управления формы, переданном напрямую, найденном по CSS-селектору или сгруппированном в `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`SSR-безопасность`}),`: Сразу возвращает `,c.jsx(n.code,{children:`false`}),` вне DOM-окружения или если `,c.jsx(n.code,{children:`element`}),` равен `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`RadioNodeList`}),`: Рекурсивно применяет значение ко всем `,c.jsx(n.code,{children:`Element`}),` внутри `,c.jsx(n.code,{children:`RadioNodeList`}),` (корректно обрабатывая как группы радиокнопок, так и другие контролы с общим `,c.jsx(n.code,{children:`name`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Типы полей ввода`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`checkbox`}),` — присваивает `,c.jsx(n.code,{children:`Boolean(value)`}),` в `,c.jsx(n.code,{children:`checked`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`radio`}),` — устанавливает `,c.jsx(n.code,{children:`checked = true`}),` только если `,c.jsx(n.code,{children:`value`}),` не является `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),` и совпадает с `,c.jsx(n.code,{children:`element.value`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file`}),` — записывает `,c.jsx(n.code,{children:`FileList`}),`, `,c.jsx(n.code,{children:`File`}),` или `,c.jsx(n.code,{children:`File[]`}),` через `,c.jsx(n.code,{children:`createFileList`}),` (с учётом `,c.jsx(n.code,{children:`multiple`}),`), очищает `,c.jsx(n.code,{children:`value`}),` в `,c.jsx(n.code,{children:`""`}),` при `,c.jsx(n.code,{children:`""`}),` / `,c.jsx(n.code,{children:`null`}),` / `,c.jsx(n.code,{children:`undefined`}),` / `,c.jsx(n.code,{children:`[]`}),` и безопасно игнорирует строковые пути без исключений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`button`}),`, `,c.jsx(n.code,{children:`submit`}),`, `,c.jsx(n.code,{children:`reset`}),`, `,c.jsx(n.code,{children:`image`}),` — игнорируются (возвращается `,c.jsx(n.code,{children:`false`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Остальные `,c.jsx(n.code,{children:`<input>`}),`, `,c.jsx(n.code,{children:`<textarea>`}),` и `,c.jsx(n.code,{children:`<select>`}),` — безопасно преобразует значение через `,c.jsx(n.code,{children:`anyToString(value, { isBooleanString: true, trim: false })`}),` (`,c.jsx(n.code,{children:`""`}),` для `,c.jsx(n.code,{children:`null`}),`/`,c.jsx(n.code,{children:`undefined`}),`, сохраняя пробелы и безопасно сериализуя объекты).`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`element?: ElementOrString<Element> | RadioNodeList | null`}),` — Целевой DOM-элемент, CSS-селектор или `,c.jsx(n.code,{children:`RadioNodeList`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`value?: unknown`}),` — Новое устанавливаемое значение.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),`
`,c.jsx(n.code,{children:`boolean`}),` — `,c.jsx(n.code,{children:`true`}),`, если значение хотя бы одного контрола было обновлено, иначе `,c.jsx(n.code,{children:`false`}),`.`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { setElementValue } from '@dxtmisha/functional-basic'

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
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};