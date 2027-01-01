import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToAnimate - Преобразование анимации`}),`
`,c.jsx(n.h1,{id:`класс-propertiestoanimate`,children:`Класс PropertiesToAnimate`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToAnimate`}),` представляет собой конкретный обработчик для трансформации конфигураций анимации. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),` и преобразует кадры (frames) и ключевые кадры анимации в стандартизированные, кэшируемые структуры.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Идентификация кадров`}),` — Автоматически находит свойства типа `,c.jsx(n.code,{children:`PropertyType.animate`}),` и сопоставляет их ключевые кадры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Иерархическое именование`}),` — Комбинирует сегменты родительских путей для генерации уникальных описательных имен дочерних элементов анимации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет обработанные свойства в файл кэша `,c.jsx(n.code,{children:`044-animate`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Создайте экземпляр `,c.jsx(n.code,{children:`PropertiesToAnimate`}),`, передав коллекцию `,c.jsx(n.code,{children:`PropertiesItems`}),`, а затем вызовите метод запуска:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToAnimate(items)
transformer.to() // Запускает init() и сохраняет кэш
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`жизненный-цикл-и-вспомогательные-методы`,children:`Жизненный цикл и вспомогательные методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для разрешения групп анимационных кадров и переопределения свойств кадров.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(name: string, item: PropertyItem, parents: PropertyItemsItem['parents']): string`}),` — Генерирует уникальное имя через дефис на основе предков пути, если у элемента не установлен флаг `,c.jsx(n.code,{children:`fullName`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};