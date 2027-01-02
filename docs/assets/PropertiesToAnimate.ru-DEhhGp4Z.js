import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToAnimate - Преобразование анимации`}),`
`,c.jsx(t.h1,{id:`класс-propertiestoanimate`,children:`Класс PropertiesToAnimate`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesToAnimate`}),` представляет собой конкретный обработчик для трансформации конфигураций анимации. Он наследует класс `,c.jsx(t.code,{children:`PropertiesToAbstract`}),` и преобразует кадры (frames) и ключевые кадры анимации в стандартизированные, кэшируемые структуры.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Идентификация кадров`}),` — Автоматически находит свойства типа `,c.jsx(t.code,{children:`PropertyType.animate`}),` и сопоставляет их ключевые кадры.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Иерархическое именование`}),` — Комбинирует сегменты родительских путей для генерации уникальных описательных имен дочерних элементов анимации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Кэширование результатов`}),` — Сохраняет обработанные свойства в файл кэша `,c.jsx(t.code,{children:`044-animate`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Создайте экземпляр `,c.jsx(t.code,{children:`PropertiesToAnimate`}),`, передав коллекцию `,c.jsx(t.code,{children:`PropertiesItems`}),`, а затем вызовите метод запуска:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const transformer = new PropertiesToAnimate(items)
transformer.to() // Запускает init() и сохраняет кэш
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для разрешения групп анимационных кадров и переопределения свойств кадров.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Генерирует уникальное имя через дефис на основе предков пути, если у элемента не установлен флаг `,c.jsx(t.code,{children:`fullName`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};