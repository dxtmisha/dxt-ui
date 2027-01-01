import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSub - Разрешение вложенных выражений интерполяции значений`}),`
`,c.jsx(n.h1,{id:`класс-propertiestosub`,children:`Класс PropertiesToSub`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToSub`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToSub`}),` рекурсивно разрешает вложенные выражения интерполяции в фигурных скобках (такие как `,c.jsx(n.code,{children:`calc({ref.width} * 2)`}),`) внутри значений токенов. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Разрешение вложенных значений`}),` — Рекурсивно разрешает вложенные фигурные скобки, содержащие ссылки на переменные, внутри более крупных строковых значений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Защита от циклов`}),` — Ограничивает операции поиска до 24 итераций во избежание бесконечных циклов в циклических определениях.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Очистка фигурных скобок`}),` — Автоматически удаляет внешние фигурные скобки, если для токена установлено значение `,c.jsx(n.code,{children:`fullValue`}),` равное true.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные подзначения в файл кэша `,c.jsx(n.code,{children:`006-sub`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-разрешения`,children:`Операции разрешения`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска и разрешения всех свойств с подзначениями.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Возвращает true, если значение токена содержит вложенный шаблон фигурных скобок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Итеративно разрешает маркеры интерполяции фигурных скобок, используя глобальный реестр элементов свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Разрешает подзначения для одного элемента свойства и удаляет фигурные скобки, если установлен флаг `,c.jsx(n.code,{children:`fullValue`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};