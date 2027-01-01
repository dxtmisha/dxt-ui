import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToLink - Разрешение ссылок на значения токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiestolink`,children:`Класс PropertiesToLink`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToLink`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToLink`}),` разрешает внутренние ссылки в фигурных скобках (например, `,c.jsx(n.code,{children:`{design.component.property}`}),`) в дереве токенов дизайна и заменяет их фактическими значениями. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивное разрешение ссылок`}),` — Разрешает вложенные ссылки различной глубины путем итеративного обхода дерева токенов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от циклических ссылок`}),` — Ограничивает глубину обхода и помечает обработанные ссылки во избежание бесконечных циклов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка синтаксиса скобок`}),` — Проверяет токены ссылок на соответствие шаблону регулярного выражения `,c.jsx(n.code,{children:`^{...}$`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенную структуру свойств в файл кэша `,c.jsx(n.code,{children:`004-link`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-разрешения-ссылок`,children:`Операции разрешения ссылок`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска до 32 проходов разрешения ссылок, пока не перестанут обнаруживаться изменения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Рекурсивно сканирует свойства, обнаруживает ссылки, разрешает их исходные элементы и помещает их в очередь для вставки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isType(item: PropertyItem): boolean`}),` — Проверяет, соответствует ли свойство типам, поддерживающим ссылки (например, `,c.jsx(n.code,{children:`link`}),`, `,c.jsx(n.code,{children:`var`}),`, `,c.jsx(n.code,{children:`property`}),`, `,c.jsx(n.code,{children:`selector`}),`, `,c.jsx(n.code,{children:`virtual`}),`, `,c.jsx(n.code,{children:`scss`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Проверяет, является ли значение корректной строкой ссылки в фигурных скобках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isIgnore(value: string): boolean`}),` — Проверяет, помечена ли ссылка для игнорирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isLink(value: string): boolean`}),` — Проверяет, была ли ссылка уже разрешена.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Определяет, указывает ли ссылка на сложный узел объекта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Вставляет разрешенные значения обратно в ссылающиеся родительские узлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addIgnore(value: string): void`}),` — Добавляет значение в массив игнорирования.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addLink(value: string): void`}),` — Регистрирует ссылку как обработанную.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};