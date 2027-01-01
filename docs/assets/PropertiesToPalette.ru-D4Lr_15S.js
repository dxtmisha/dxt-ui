import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesToPalette - Компилятор цветовых палитр и тем`}),`
`,c.jsx(n.h1,{id:`класс-propertiestopalette`,children:`Класс PropertiesToPalette`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesToPalette`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesToPalette`}),` обрабатывает токены дизайна, относящиеся к категории `,c.jsx(n.code,{children:`palette`}),`, и компилирует их в конкретные цветовые переменные и классы, сопоставленные с темами. Он наследует класс `,c.jsx(n.code,{children:`PropertiesToAbstract`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Компиляция тем`}),` — Сопоставляет цвета палитры с вариациями тем (такими как тема по умолчанию `,c.jsx(n.code,{children:`basic`}),`) и пользовательскими макетами дизайна.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамические свойства CSS`}),` — Преобразует необработанные оттенки в переменные CSS (типа `,c.jsx(n.code,{children:`PropertyType.var`}),` и категории `,c.jsx(n.code,{children:`PropertyCategory.color`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синтез темы по умолчанию`}),` — Генерирует сопоставления значений переменных темы по умолчанию (`,c.jsx(n.code,{children:`sys-palette`}),`), используя конфигурации резервных вариантов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Кэширование результатов`}),` — Сохраняет результаты компиляции в файл кэша `,c.jsx(n.code,{children:`002-palette`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const transformer = new PropertiesToPalette(items)
transformer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`операции-жизненного-цикла-и-компиляции`,children:`Операции жизненного цикла и компиляции`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Переопределяет абстрактный шаг жизненного цикла для запуска правил компиляции стандартных цветов и пользовательских тем.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getParent(category: PropertyCategory.colors | PropertyCategory.class, parent: PropertyList): PropertyList`}),` — Безопасно извлекает или создает новый контейнер под ключом `,c.jsx(n.code,{children:`palette`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getClass(items: PropertyList, name: string): PropertyList`}),` — Извлекает или инициализирует объект класса в списке свойств для заданного цвета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getName(theme: string, name: string): string`}),` — Объединяет имя темы и имя оттенка цвета (например, `,c.jsx(n.code,{children:`basic-primary`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValue(link: string, name: string): string`}),` — Конструирует строку представления переменной в фигурных скобках.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getValueDefault(item: PropertyItem, theme: string): string`}),` — Разрешает имя оттенка цвета по умолчанию, настроенное для палитры.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`read(root?: PropertyList, theme?: string, designParent?: string): void`}),` — Обходит свойства палитры, добавляя оттенки тем и индикаторы по умолчанию к классам.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addItem(parent: PropertyList, link: string, theme: string, palette: PropertyList): void`}),` — Заполняет список свойств токенами цветов и ссылками.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addDefault(parent: PropertyList, theme: string, palette: PropertyItem): void`}),` — Настраивает резервный индикатор основной палитры `,c.jsx(n.code,{children:`sys-palette`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};