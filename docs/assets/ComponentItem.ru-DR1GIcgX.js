import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/ComponentItem - Генератор файлов компонента`}),`
`,c.jsx(t.h1,{id:`класс-componentitem`,children:`Класс ComponentItem`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`ComponentItem`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ComponentItem`}),` отвечает за создание и запись полного набора шаблонных файлов для конкретного компонента. Он загружает встроенные шаблоны (`,c.jsx(t.code,{children:`componentDocTemplates`}),`), выполняет контекстную замену плейсхолдеров и сохраняет файлы с корректными правами доступа.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Генерация 8 шаблонных файлов`}),`: Создает Vue 3 SFC (`,c.jsx(t.code,{children:`.vue`}),`), входную точку `,c.jsx(t.code,{children:`index.ts`}),`, типы `,c.jsx(t.code,{children:`types.ts`}),`, промпт материалов (`,c.jsx(t.code,{children:`materials/prompt.md`}),`), подкомпоненты (`,c.jsx(t.code,{children:`subcomponents/.gitignore`}),`) и документацию Storybook (`,c.jsx(t.code,{children:`wiki/ComponentDoc.mdx`}),`, `,c.jsx(t.code,{children:`wiki/ComponentDoc.stories.ts`}),`, `,c.jsx(t.code,{children:`wiki/prompt.md`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая замена плейсхолдеров`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> имя компонента в PascalCase (`,c.jsx(t.code,{children:`this.getName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> имя компонента в kebab-case (`,c.jsx(t.code,{children:`toKebabCase(this.getName())`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> имя пакета из `,c.jsx(t.code,{children:`package.json`}),` (`,c.jsx(t.code,{children:`this.getProjectName()`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> относительный путь компонента (`,c.jsx(t.code,{children:`src/components/ComponentName`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление правами доступа`}),`: Вызывает `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),` для всех записанных файлов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`конструктор`,children:`Конструктор`}),`
`,c.jsx(t.p,{children:`Принимает путь к директории компонента:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const component = new ComponentItem('Button')
component.make()
`})}),`
`,c.jsx(t.h3,{id:`свойства-класса`,children:`Свойства класса`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readonly path: string`}),` — относительный путь к директории компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected sample: Record<string, string>`}),` — карта файлов шаблонов (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — основной метод генерации:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Выводит в консоль имя компонента и путь (`,c.jsx(t.code,{children:`Component create: <Name>`}),`, `,c.jsx(t.code,{children:`path: <path>`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Итерирует по всем шаблонам из `,c.jsx(t.code,{children:`getFilesSample()`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Читает содержимое шаблона (`,c.jsx(t.code,{children:`readSample`}),`), выполняет подстановку данных (`,c.jsx(t.code,{children:`replacement`}),`) и записывает файл (`,c.jsx(t.code,{children:`writeFile`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Выводит в консоль `,c.jsx(t.code,{children:`end`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilePath(path: string): string[]`}),` — формирует путь назначения для выходного файла через `,c.jsx(t.code,{children:`getComponentPaths(this.path)`}),` с заменой имени файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getFilesSample(): string[]`}),` — возвращает список путей всех файлов шаблонов (`,c.jsx(t.code,{children:`Object.keys(this.sample)`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getName(): string`}),` — извлекает имя компонента из последнего сегмента пути `,c.jsx(t.code,{children:`this.path`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getProjectName(): string`}),` — возвращает имя проекта из `,c.jsx(t.code,{children:`package.json`}),` или `,c.jsx(t.code,{children:`'Project'`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readPackage(): Record<string, any>`}),` — считывает `,c.jsx(t.code,{children:`package.json`}),` текущего пакета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected readSample(path: string): string`}),` — возвращает исходный текст шаблона по его ключу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected replacement(contentOrPath: string): string`}),` — выполняет строковые подстановки плейсхолдеров в путях и содержимом файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected writeFile(path: string, content: string): void`}),` — записывает сгенерированный файл на диск через `,c.jsx(t.code,{children:`PropertiesFile.writeByPath`}),` и применяет `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};