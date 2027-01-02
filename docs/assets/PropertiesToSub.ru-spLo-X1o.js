import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToSub - Разрешение вложенных выражений интерполяции значений`}),`
`,c.jsx(t.h1,{id:`класс-propertiestosub`,children:`Класс PropertiesToSub`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToSub`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToSub`}),` рекурсивно разрешает вложенные выражения интерполяции в фигурных скобках (такие как `,c.jsx(t.code,{children:`calc({ref.width} * 2)`}),`) внутри значений токенов. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение вложенных значений`}),` — Рекурсивно разрешает вложенные фигурные скобки, содержащие ссылки на переменные, внутри более крупных строковых значений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Защита от циклов`}),` — Ограничивает операции поиска до 24 итераций во избежание бесконечных циклов в циклических определениях.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Очистка фигурных скобок`}),` — Автоматически удаляет внешние фигурные скобки, если для токена установлено значение `,c.jsx(t.code,{children:`fullValue`}),` равное true.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет разрешенные подзначения в файл кэша `,c.jsx(t.code,{children:`006-sub`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToSub(items)
transformer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`операции-разрешения`,children:`Операции разрешения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для поиска и разрешения всех свойств с подзначениями.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`is(value: PropertyItem['value']): boolean`}),` — Возвращает true, если значение токена содержит вложенный шаблон фигурных скобок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getValue(design: string, component: string, value: string): string`}),` — Итеративно разрешает маркеры интерполяции фигурных скобок, используя глобальный реестр элементов свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`read({ design, component, item }: PropertyItemsItem): void`}),` — Разрешает подзначения для одного элемента свойства и удаляет фигурные скобки, если установлен флаг `,c.jsx(t.code,{children:`fullValue`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};