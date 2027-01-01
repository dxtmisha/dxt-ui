import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToDuplicate - Детектор дубликатов токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoduplicate`,children:`Класс PropertiesToDuplicate`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToDuplicate`}),` сканирует дерево токенов дизайна для поиска идентичных структур или групп значений, помечая дублирующиеся узлы для стимулирования их повторного использования. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск идентичных узлов`}),` — Сравнивает сериализованные строковые значения конфигураций токенов, содержащих 5 или более ключей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Группировка дубликатов`}),` — Группирует идентичные объекты и выводит общее имя в формате camelCase, отражающее их логическую связь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пометка метаданными`}),` — Записывает ссылку `,c.jsx(n.code,{children:`duplicate`}),` в элементы, что позволяет другим процессорам предлагать оптимизацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет отчеты о дубликатах в файл кэша `,c.jsx(n.code,{children:`910-duplicate`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToDuplicate(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-обнаружения`,children:`Операции обнаружения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска проверки дубликатов и применения пометок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(properties: PropertiesDuplicateItem['properties']): string`}),` — Форматирует групповое имя в camelCase, используя уникальные части путей продублированных элементов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`findDuplicate(list: PropertiesDuplicateList, valueDuplicate: string): PropertiesDuplicateList`}),` — Обходит список кандидатов-конфигураций для поиска совпадений с целевой строкой дубликата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initList(): PropertiesDuplicateList`}),` — Сканирует все дерево токенов для построения плоской карты сложных конфигураций (содержащих >= 5 ключей) для сравнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`initDuplicate(list: PropertiesDuplicateList): PropertiesDuplicate`}),` — Объединяет совпадающие записи в разгруппированные наборы.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};