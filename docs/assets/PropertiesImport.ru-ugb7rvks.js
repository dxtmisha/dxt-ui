import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesImport - Резолвер внешних токенов`}),`
`,c.jsx(t.h1,{id:`класс-propertiesimport`,children:`Класс PropertiesImport`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`PropertiesImport`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`PropertiesImport`}),` — это специализированный менеджер для разрешения и интеграции ссылок на внешние файлы внутри кластеров токенов дизайна. Он позволяет разработчикам модульно распределять определения свойств по нескольким файлам или директориям, предоставляя мощные механизмы глубокого связывания со специфическими структурами данных и рекурсивного объединения независимых наборов токенов в единую унифицированную конфигурацию.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модульное разрешение`}),` — прозрачно включает внешние `,c.jsx(t.code,{children:`.json`}),` файлы или целые директории в дерево свойств.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глубокие ссылки (Deep-Linking)`}),` — поддерживает идентификаторы фрагментов (например, `,c.jsx(t.code,{children:`#path.to.node`}),`) для импорта только определенных подмножеств внешнего файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Рекурсивный импорт директорий`}),` — автоматически сопоставляет структуры папок с пространствами имен свойств при ссылке на директорию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Контекстное разрешение`}),` — отслеживает текущий уровень директории для правильного разрешения относительных путей файлов во время глубокого обхода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Нормализованное слияние`}),` — гарантирует, что импортированные данные проходят через `,c.jsx(t.code,{children:`PropertiesStandard`}),` перед объединением с родительским деревом.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(t.code,{children:`PropertiesImport(properties, root)`}),`.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`properties: PropertyList`}),` — начальный список свойств (дерево токенов) для обработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`root: string[]`}),` — сегменты базового пути для разрешения относительных ссылок на файлы.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// 1. Подготовка исходных данных и контекста пути
const initialProperties = { 
  button: { type: 'file', value: 'components/button.json' } 
}
const rootPath = ['src', 'tokens']

// 2. Создание экземпляра импортера
const importer = new PropertiesImport(initialProperties, rootPath)

// 3. Запуск процесса разрешения внешних ссылок
const resolvedData = importer.to()
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`to(properties, root): PropertyList`}),` — разрешает и объединяет все внешние ссылки на файлы внутри кластера свойств.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(t.h3,{id:`поток-разрешения-внешних-ссылок`,children:`Поток разрешения внешних ссылок`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`PropertiesImport`}),` управляет многоэтапным конвейером разрешения:`]}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Детекция`}),`: При обходе дерева класс ищет элементы, где `,c.jsx(t.code,{children:`value`}),` является строкой, а метаданные типа соответствуют `,c.jsx(t.code,{children:`PropertyType.file`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Парсинг ссылки`}),`: Строка ссылки (например, `,c.jsx(t.code,{children:`theme/colors.json#primary`}),`) разделяется на физический `,c.jsx(t.code,{children:`path`}),` файла и опциональный фрагмент внутренней ссылки `,c.jsx(t.code,{children:`link`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение ввода-вывода`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Одиночный файл`}),`: Читает целевой файл через `,c.jsx(t.code,{children:`PropertiesCache`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Директория`}),`: Сопоставляет все файлы `,c.jsx(t.code,{children:`.json`}),` в папке с дочерними свойствами, названными по имени файлов.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Глубокое извлечение`}),`: Если присутствует идентификатор фрагмента (`,c.jsx(t.code,{children:`#`}),`), класс проходит по прочитанному объекту, чтобы вернуть только запрошенный подпуть.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Стандартизация и рекурсия`}),`: Извлеченные данные передаются в `,c.jsx(t.code,{children:`PropertiesStandard`}),` для нормализации, а затем рекурсивно возвраруются в `,c.jsx(t.code,{children:`to()`}),` для разрешения любых `,c.jsx(t.em,{children:`вложенных`}),` импортов внутри только что включенного файла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Слияние`}),`: Итоговые данные рекурсивно объединяются с родительской структурой с помощью `,c.jsx(t.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};