import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToLink - Разрешение ссылок на значения токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiestolink`,children:`Класс PropertiesToLink`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToLink`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToLink`}),` разрешает внутренние ссылки в фигурных скобках (например, `,c.jsx(t.code,{children:`{design.component.property}`}),`) в дереве токенов дизайна и заменяет их фактическими значениями. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивное разрешение ссылок`}),` — Разрешает вложенные ссылки различной глубины путем итеративного обхода дерева токенов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от циклических ссылок`}),` — Ограничивает глубину обхода и помечает обработанные ссылки во избежание бесконечных циклов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка синтаксиса скобок`}),` — Проверяет токены ссылок на соответствие шаблону регулярного выражения `,c.jsx(t.code,{children:`^{...}$`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенную структуру свойств в файл кэша `,c.jsx(t.code,{children:`004-link`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToLink(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-разрешения-ссылок`,children:`Операции разрешения ссылок`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска до 32 проходов разрешения ссылок, пока не перестанут обнаруживаться изменения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read(design?: string, component?: string, properties?, parent?: string[]): boolean`}),` — Рекурсивно сканирует свойства, обнаруживает ссылки, разрешает их исходные элементы и помещает их в очередь для вставки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isType(item: PropertyItem): boolean`}),` — Проверяет, соответствует ли свойство типам, поддерживающим ссылки (например, `,c.jsx(t.code,{children:`link`}),`, `,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`property`}),`, `,c.jsx(t.code,{children:`selector`}),`, `,c.jsx(t.code,{children:`virtual`}),`, `,c.jsx(t.code,{children:`scss`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isValue(value: PropertyItem['value']): value is string`}),` — Проверяет, является ли значение корректной строкой ссылки в фигурных скобках.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isIgnore(value: string): boolean`}),` — Проверяет, помечена ли ссылка для игнорирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isLink(value: string): boolean`}),` — Проверяет, была ли ссылка уже разрешена.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isData(value: PropertyItem['value']): value is PropertyList`}),` — Определяет, указывает ли ссылка на сложный узел объекта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(parent: string[], items: PropertyLinkItem[]): void`}),` — Вставляет разрешенные значения обратно в ссылающиеся родительские узлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addIgnore(value: string): void`}),` — Добавляет значение в массив игнорирования.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addLink(value: string): void`}),` — Регистрирует ссылку как обработанную.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};