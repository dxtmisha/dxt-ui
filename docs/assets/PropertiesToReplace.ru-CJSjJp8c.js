import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToReplace - Преобразование строк регулярными выражениями`}),`
`,c.jsx(t.h1,{id:`класс-propertiestoreplace`,children:`Класс PropertiesToReplace`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToReplace`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToReplace`}),` преобразует строковые значения токенов дизайна с помощью регулярных выражений, заданных конфигурацией `,c.jsx(t.code,{children:`replace`}),`. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Регулярные выражения`}),` — Оценивает критерии соответствия регулярных выражений и переопределяет значения токенов обработанным выводом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие варианты конфигурации`}),` — Поддерживает как короткие строки шаблонов, так и подробные объекты конфигурации `,c.jsx(t.code,{children:`PropertyReplace`}),` (определяющие шаблон, флаги и строки замены).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная очистка`}),` — Удаляет временный флаг директивы `,c.jsx(t.code,{children:`replace`}),` из свойств токена после успешного преобразования целевого значения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет обновленные сопоставления токенов в файл кэша `,c.jsx(t.code,{children:`001-replace`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToReplace(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-преобразования-и-утилиты`,children:`Операции преобразования и утилиты`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для прохода по всем свойствам, обнаружения строковых значений с директивой `,c.jsx(t.code,{children:`replace`}),` и выполнения преобразований.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getInfo(info: PropertiesReplaceValue): PropertyReplace`}),` — Нормализует входящие короткие шаблоны строк или подробные конфигурации в структурированные объекты `,c.jsx(t.code,{children:`PropertyReplace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(info: PropertyReplace, value: string): string`}),` — Выполняет замену по регулярному выражению, возвращая преобразованную строку.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};