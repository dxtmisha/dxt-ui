import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiWikiItem - Обработчик компонента AI Wiki`}),`
`,c.jsx(t.h1,{id:`класс-libraryaiwikiitem`,children:`Класс LibraryAiWikiItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),` является оберткой над данными компонента, специально разработанной для обработки операций, связанных с AI Wiki, для отдельного компонента. Он предоставляет методы для проверки существования файлов AI Wiki, генерации кодов компонентов и создания строк импорта.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка статуса`}),`: Определяет, есть ли у компонента соответствующий файл реализации AI Wiki.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация импорта`}),`: Создает корректные строки импорта TypeScript для компонента AI Wiki.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление путями`}),`: Обрабатывает разрешение путей к файлу AI Wiki компонента.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Инициализируйте `,c.jsx(t.code,{children:`LibraryAiWikiItem`}),`, предоставив объект `,c.jsx(t.code,{children:`LibraryData`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`item: LibraryData`}),` — объект, содержащий метаданные компонента (имя, дизайн, директория и т. д.).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const componentData = {
  name: 'button',
  design: 'dxt',
  alias: 'dxt.button',
  codeFull: 'DxtButton',
  dir: 'DxtButton'
}

const aiItem = new LibraryAiWikiItem(componentData)

// Проверка статуса
if (aiItem.isAiWiki()) {
  const importStr = aiItem.getImport()
  // "import DxtButton from '../../components/DxtButton/DxtButtonAiWiki.vue'"
}
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isAiWiki(): boolean`}),` — проверяет, существует ли соответствующий файл `,c.jsx(t.code,{children:`*AiWiki.vue`}),` в директории компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getCode(): string`}),` — возвращает полный идентификатор кода компонента (например, `,c.jsx(t.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getComponentFileNameAiWiki(): string`}),` — возвращает ожидаемое имя файла для реализации AI Wiki (например, `,c.jsx(t.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImport(): string`}),` — генерирует строку импорта TypeScript для компонента AI Wiki.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};