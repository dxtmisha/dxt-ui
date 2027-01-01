import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/StylesToAbstract - Базовый класс для преобразования стилей`}),`
`,c.jsx(t.h1,{id:`класс-stylestoabstract`,children:`Класс StylesToAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`StylesToAbstract`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`StylesToAbstract`}),` является основой для всех механизмов преобразования стилей. Он предоставляет стандартизированный интерфейс и набор вспомогательных методов для перевода свойств дизайна в CSS-совместимые структуры.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизированный конвейер обработки`}),` — Гарантирует, что все подклассы следуют одному и тому же рабочему процессу: `,c.jsx(t.code,{children:`make`}),` → `,c.jsx(t.code,{children:`treatment`}),` → `,c.jsx(t.code,{children:`addSpace`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление контекстом свойств`}),` — Автоматически управляет текущим свойством дизайна, уровнями отступов и положением в дереве.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкое делегирование контента`}),` — Поддерживает рекурсивную обработку свойств через вызываемых функций.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Разрешение путей и имен`}),` — Встроенные помощники для извлечения и нормализации имен свойств и значений CSS.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Являясь абстрактным классом, `,c.jsx(t.code,{children:`StylesToAbstract`}),` не может быть создан напрямую. Он служит базой для конкретных преобразователей стилей.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`property: PropertyItemsItem`}),` — текущая ветка дерева свойств, которая обрабатывается.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`space: string`}),` — строка отступа (например, `,c.jsx(t.code,{children:`"  "`}),` или `,c.jsx(t.code,{children:`"\\t"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`content?: () => string[]`}),` — вызываемая функция, используемая для обработки подсвойств (необязательно).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`first?: boolean`}),` — указывает, является ли этот элемент первым в текущем списке или на уровне дерева (необязательно, по умолчанию: `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Пример: Создание конкретной реализации
class StylesToCustom extends StylesToAbstract {
  protected treatment(): string[] {
    // Определите здесь логику преобразования
    return [
      \`\${this.getName()} {\`,
      \`  content: \${this.getValue()};\`,
      '}'
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): string[]`}),` — Основная точка входа. Организует преобразование и добавляет необходимый отступ к каждой строке.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`абстрактные`,children:`Абстрактные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`treatment(): string[]`}),` — Определяет конкретную логику преобразования данных свойства в структуру стиля. Подклассы должны реализовать этот метод.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};