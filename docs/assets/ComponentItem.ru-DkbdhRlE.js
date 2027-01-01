import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/ComponentItem - Генератор файлов компонента`}),`
`,c.jsx(n.h1,{id:`класс-componentitem`,children:`Класс ComponentItem`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`ComponentItem`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ComponentItem`}),` отвечает за создание и запись полного набора шаблонных файлов для конкретного компонента. Он загружает встроенные шаблоны (`,c.jsx(n.code,{children:`componentDocTemplates`}),`), выполняет контекстную замену плейсхолдеров и сохраняет файлы с корректными правами доступа.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Генерация 8 шаблонных файлов`}),`: Создает Vue 3 SFC (`,c.jsx(n.code,{children:`.vue`}),`), входную точку `,c.jsx(n.code,{children:`index.ts`}),`, типы `,c.jsx(n.code,{children:`types.ts`}),`, промпт материалов (`,c.jsx(n.code,{children:`materials/prompt.md`}),`), подкомпоненты (`,c.jsx(n.code,{children:`subcomponents/.gitignore`}),`) и документацию Storybook (`,c.jsx(n.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(n.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(n.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая замена плейсхолдеров`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> имя компонента в PascalCase (`,c.jsx(n.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> имя компонента в kebab-case (`,c.jsx(n.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> имя пакета из `,c.jsx(n.code,{children:`package.json`}),` (`,c.jsx(n.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> относительный путь компонента (`,c.jsx(n.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление правами доступа`}),`: Вызывает `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),` для всех записанных файлов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(n.p,{children:`Принимает путь к директории компонента:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(n.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readonly path: string`}),` — относительный путь к директории компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected sample: Record<string, string>`}),` — карта файлов шаблонов (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — основной метод генерации:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Выводит в консоль имя компонента и путь (`,c.jsx(n.code,{children:`Component create: <Name>`}),`, `,c.jsx(n.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Итерирует по всем шаблонам из `,c.jsx(n.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Читает содержимое шаблона (`,c.jsx(n.code,{children:`readSample`}),`), выполняет подстановку данных (`,c.jsx(n.code,{children:`replacement`}),`) и записывает файл (`,c.jsx(n.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Выводит в консоль `,c.jsx(n.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilePath(path: string): string[]`}),` — формирует путь назначения для выходного файла через `,c.jsx(n.code,{children:`getComponentPaths(this.path)`}),` с заменой имени файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getFilesSample(): string[]`}),` — возвращает список путей всех файлов шаблонов (`,c.jsx(n.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getName(): string`}),` — извлекает имя компонента из последнего сегмента пути `,c.jsx(n.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getProjectName(): string`}),` — возвращает имя проекта из `,c.jsx(n.code,{children:`package.json`}),` или `,c.jsx(n.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readPackage(): Record<string, any>`}),` — считывает `,c.jsx(n.code,{children:`package.json`}),` текущего пакета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected readSample(path: string): string`}),` — возвращает исходный текст шаблона по его ключу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected replacement(contentOrPath: string): string`}),` — выполняет строковые подстановки плейсхолдеров в путях и содержимом файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected writeFile(path: string, content: string): void`}),` — записывает сгенерированный файл на диск через `,c.jsx(n.code,{children:`PropertiesFile.writeByPath`}),` и применяет `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};