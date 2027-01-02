import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/ComponentCreator - Автоматическое создание компонентов`}),`
`,c.jsx(t.h1,{id:`класс-componentcreator`,children:`Класс ComponentCreator`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`ComponentCreator`}),` — это утилита автоматизации для обнаружения пустых папок внутри директории компонентов (`,c.jsx(t.code,{children:`src/components/`}),`) и создания их начальной структуры (скаффолдинга). Он сканирует настроенные пути компонентов и инициирует создание полного набора файлов шаблонов через `,c.jsx(t.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое обнаружение`}),`: Рекурсивно сканирует директорию `,c.jsx(t.code,{children:`src/components/`}),` с помощью `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация пустых папок`}),`: Выбирает только те директории, в которых полностью отсутствуют файлы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Пакетная генерация`}),`: Инициирует `,c.jsx(t.code,{children:`ComponentItem`}),` для каждой найденной пустой папки, разворачивая полноценный набор файлов компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Согласованность архитектуры`}),`: Гарантирует единообразие структуры всех новых компонентов в дизайн-системе.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Создайте новый экземпляр `,c.jsx(t.code,{children:`ComponentCreator`}),`. Он автоматически использует стандартную директорию компонентов `,c.jsx(t.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`make(): void`}),` — основной метод оркестрации:`,`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Вызывает `,c.jsx(t.code,{children:`getDirs()`}),` для получения списка пустых директорий.`]}),`
`,c.jsxs(t.li,{children:[`Для каждого найденного пути создает экземпляр `,c.jsx(t.code,{children:`ComponentItem(path)`}),` и вызывает метод `,c.jsx(t.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`protected getDirs(): string[]`}),` — сканирует `,c.jsx(t.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(t.code,{children:`src/components/`}),`) через `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` и возвращает массив путей к папкам, для которых `,c.jsx(t.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts/ui'

// Сканирование и создание шаблонов во всех пустых папках компонентов
new ComponentCreator().make()
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};