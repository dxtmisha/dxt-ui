import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/ComponentCreator - Автоматическое создание компонентов`}),`
`,c.jsx(n.h1,{id:`класс-componentcreator`,children:`Класс ComponentCreator`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`ComponentCreator`}),` — это утилита автоматизации для обнаружения пустых папок внутри директории компонентов (`,c.jsx(n.code,{children:`src/components/`}),`) и создания их начальной структуры (скаффолдинга). Он сканирует настроенные пути компонентов и инициирует создание полного набора файлов шаблонов через `,c.jsx(n.code,{children:`ComponentItem`}),`.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое обнаружение`}),`: Рекурсивно сканирует директорию `,c.jsx(n.code,{children:`src/components/`}),` с помощью `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация пустых папок`}),`: Выбирает только те директории, в которых полностью отсутствуют файлы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Пакетная генерация`}),`: Инициирует `,c.jsx(n.code,{children:`ComponentItem`}),` для каждой найденной пустой папки, разворачивая полноценный набор файлов компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Согласованность архитектуры`}),`: Гарантирует единообразие структуры всех новых компонентов в дизайн-системе.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Создайте новый экземпляр `,c.jsx(n.code,{children:`ComponentCreator`}),`. Он автоматически использует стандартную директорию компонентов `,c.jsx(n.code,{children:`src/components/`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

const creator = new ComponentCreator()
creator.make()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`make(): void`}),` — основной метод оркестрации:`,`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Вызывает `,c.jsx(n.code,{children:`getDirs()`}),` для получения списка пустых директорий.`]}),`
`,c.jsxs(n.li,{children:[`Для каждого найденного пути создает экземпляр `,c.jsx(n.code,{children:`ComponentItem(path)`}),` и вызывает метод `,c.jsx(n.code,{children:`.make()`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`protected getDirs(): string[]`}),` — сканирует `,c.jsx(n.code,{children:`UI_DIRS_COMPONENTS`}),` (`,c.jsx(n.code,{children:`src/components/`}),`) через `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` и возвращает массив путей к папкам, для которых `,c.jsx(n.code,{children:`PropertiesFile.readDir(getComponentPaths(path)).length === 0`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`пример-использования`,children:`Пример использования`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ComponentCreator } from '@dxtmisha/scripts'

// Сканирование и создание шаблонов во всех пустых папках компонентов
new ComponentCreator().make()
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};