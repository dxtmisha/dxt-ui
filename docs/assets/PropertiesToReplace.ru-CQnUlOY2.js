import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToReplace - Преобразование строк регулярными выражениями`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoreplace`,children:`Класс PropertiesToReplace`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToReplace`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToReplace`}),` преобразует строковые значения токенов дизайна с помощью регулярных выражений, заданных конфигурацией `,c.jsx(n.code,{children:`replace`}),`. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Регулярные выражения`}),` — Оценивает критерии соответствия регулярных выражений и переопределяет значения токенов обработанным выводом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие варианты конфигурации`}),` — Поддерживает как короткие строки шаблонов, так и подробные объекты конфигурации `,c.jsx(n.code,{children:`PropertyReplace`}),` (определяющие шаблон, флаги и строки замены).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная очистка`}),` — Удаляет временный флаг директивы `,c.jsx(n.code,{children:`replace`}),` из свойств токена после успешного преобразования целевого значения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет обновленные сопоставления токенов в файл кэша `,c.jsx(n.code,{children:`001-replace`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToReplace(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-преобразования-и-утилиты`,children:`Операции преобразования и утилиты`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для прохода по всем свойствам, обнаружения строковых значений с директивой `,c.jsx(n.code,{children:`replace`}),` и выполнения преобразований.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getInfo(info: PropertiesReplaceValue): PropertyReplace`}),` — Нормализует входящие короткие шаблоны строк или подробные конфигурации в структурированные объекты `,c.jsx(n.code,{children:`PropertyReplace`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(info: PropertyReplace, value: string): string`}),` — Выполняет замену по регулярному выражению, возвращая преобразованную строку.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};