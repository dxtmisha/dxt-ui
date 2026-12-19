import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/LibraryAiWikiItem - Обработчик компонента AI Wiki`}),`
`,c.jsx(n.h1,{id:`класс-libraryaiwikiitem`,children:`Класс LibraryAiWikiItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),` является оберткой над данными компонента, специально разработанной для обработки операций, связанных с AI Wiki, для отдельного компонента. Он предоставляет методы для проверки существования файлов AI Wiki, генерации кодов компонентов и создания строк импорта.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка статуса`}),`: Определяет, есть ли у компонента соответствующий файл реализации AI Wiki.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация импорта`}),`: Создает корректные строки импорта TypeScript для компонента AI Wiki.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление путями`}),`: Обрабатывает разрешение путей к файлу AI Wiki компонента.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Инициализируйте `,c.jsx(n.code,{children:`LibraryAiWikiItem`}),`, предоставив объект `,c.jsx(n.code,{children:`LibraryData`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`item: LibraryData`}),` — объект, содержащий метаданные компонента (имя, дизайн, директория и т. д.).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { LibraryAiWikiItem } from '@dxtmisha/scripts'

const componentData = {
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
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`состояние`,children:`Состояние`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isAiWiki(): boolean`}),` — проверяет, существует ли соответствующий файл `,c.jsx(n.code,{children:`*AiWiki.vue`}),` в директории компонента.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`получение-данных`,children:`Получение данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getCode(): string`}),` — возвращает полный идентификатор кода компонента (например, `,c.jsx(n.code,{children:`DxtButton`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getComponentFileNameAiWiki(): string`}),` — возвращает ожидаемое имя файла для реализации AI Wiki (например, `,c.jsx(n.code,{children:`DxtButtonAiWiki.vue`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImport(): string`}),` — генерирует строку импорта TypeScript для компонента AI Wiki.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};