import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToVar - Преобразование значений переменных CSS`}),`
`,c.jsx(t.h1,{id:`класс-propertiestovar`,children:`Класс PropertiesToVar`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToVar`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToVar`}),` преобразует токены дизайна, представляющие переменные, в стандартные пользовательские свойства CSS (`,c.jsx(t.code,{children:`--var-name: values`}),`). Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синтез переменных CSS`}),` — Преобразует имена токенов переменных в пользовательские свойства с префиксом из двух дефисов (`,c.jsx(t.code,{children:`--prefix-name`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Математические выражения`}),` — Автоматически оборачивает стандартные математические выражения (`,c.jsx(t.code,{children:`+`}),`, `,c.jsx(t.code,{children:`-`}),`, `,c.jsx(t.code,{children:`*`}),`, `,c.jsx(t.code,{children:`/`}),`) внутри блоков `,c.jsx(t.code,{children:`calc(...)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Развертывание ссылок`}),` — Разрешает ссылки в фигурных скобках в вложенные форматы CSS `,c.jsx(t.code,{children:`var(...)`}),` с поддержкой резервных значений по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение прозрачности`}),` — Безопасно обнаруживает переменные цветов, содержащие атрибуты прозрачности, помечая их метаданными прозрачности.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные определения переменных в файл кэша `,c.jsx(t.code,{children:`020-var`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToVar(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-разрешения`,children:`Операции разрешения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для получения узлов типов переменных, синтезирования имен переменных, форматирования их значений CSS и разрешения прозрачности цветов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(property: PropertyItemsItem): string`}),` — Создает стандартные ключи именования свойств CSS (например, `,c.jsx(t.code,{children:`--sys-color-primary`}),`), ограниченные родительскими пространствами имен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toCalculator(value: string, full?: boolean): string`}),` — Оборачивает математические выражения в инструкции `,c.jsx(t.code,{children:`calc()`}),`, если они еще не отформатированы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toLink(value: string): string`}),` — Нормализует ключи индексов ссылок в стандартные сегменты имен переменных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toValue(value: string, defaultValue?: PropertyItem['_default']): string`}),` — Рекурсивно разрешает вложенные ссылки в фигурных скобках в стандартные значения CSS `,c.jsx(t.code,{children:`var(--name, fallback)`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isNone(parents: PropertyItemsParent[]): boolean`}),` — Возвращает true, если какой-либо родительский элемент имеет тип `,c.jsx(t.code,{children:`PropertyType.none`}),`, представляющий скрытое свойство.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isColorWithOpacity(property: PropertyItemsItem): boolean`}),` — Безопасно обходит ссылки на цвета для проверки активности свойств прозрачности.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};