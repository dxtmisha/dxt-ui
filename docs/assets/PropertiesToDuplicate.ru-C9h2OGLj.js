import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToDuplicate - Детектор дубликатов токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiestoduplicate`,children:`Класс PropertiesToDuplicate`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToDuplicate`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToDuplicate`}),` сканирует дерево токенов дизайна для поиска идентичных структур или групп значений, помечая дублирующиеся узлы для стимулирования их повторного использования. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск идентичных узлов`}),` — Сравнивает сериализованные строковые значения конфигураций токенов, содержащих 5 или более ключей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Группировка дубликатов`}),` — Группирует идентичные объекты и выводит общее имя в формате camelCase, отражающее их логическую связь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пометка метаданными`}),` — Записывает ссылку `,c.jsx(t.code,{children:`duplicate`}),` в элементы, что позволяет другим процессорам предлагать оптимизацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет отчеты о дубликатах в файл кэша `,c.jsx(t.code,{children:`910-duplicate`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDuplicate(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-обнаружения`,children:`Операции обнаружения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска проверки дубликатов и применения пометок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(properties: PropertiesDuplicateItem['properties']): string`}),` — Форматирует групповое имя в camelCase, используя уникальные части путей продублированных элементов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`findDuplicate(list: PropertiesDuplicateList, valueDuplicate: string): PropertiesDuplicateList`}),` — Обходит список кандидатов-конфигураций для поиска совпадений с целевой строкой дубликата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initList(): PropertiesDuplicateList`}),` — Сканирует все дерево токенов для построения плоской карты сложных конфигураций (содержащих >= 5 ключей) для сравнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`initDuplicate(list: PropertiesDuplicateList): PropertiesDuplicate`}),` — Объединяет совпадающие записи в разгруппированные наборы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};