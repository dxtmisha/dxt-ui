import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/PropertiesImport - Резолвер внешних токенов`}),`
`,c.jsx(n.h1,{id:`класс-propertiesimport`,children:`Класс PropertiesImport`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`PropertiesImport`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`PropertiesImport`}),` — это специализированный менеджер для разрешения и интеграции ссылок на внешние файлы внутри кластеров токенов дизайна. Он позволяет разработчикам модульно распределять определения свойств по нескольким файлам или директориям, предоставляя мощные механизмы глубокого связывания со специфическими структурами данных и рекурсивного объединения независимых наборов токенов в единую унифицированную конфигурацию.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модульное разрешение`}),` — прозрачно включает внешние `,c.jsx(n.code,{children:`.json`}),` файлы или целые директории в дерево свойств.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокие ссылки (Deep-Linking)`}),` — поддерживает идентификаторы фрагментов (например, `,c.jsx(n.code,{children:`#path.to.node`}),`) для импорта только определенных подмножеств внешнего файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Рекурсивный импорт директорий`}),` — автоматически сопоставляет структуры папок с пространствами имен свойств при ссылке на директорию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Контекстное разрешение`}),` — отслеживает текущий уровень директории для правильного разрешения относительных путей файлов во время глубокого обхода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Нормализованное слияние`}),` — гарантирует, что импортированные данные проходят через `,c.jsx(n.code,{children:`PropertiesStandard`}),` перед объединением с родительским деревом.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Для инициализации объекта вызовите конструктор `,c.jsx(n.code,{children:`PropertiesImport(properties, root)`}),`.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`properties: PropertyList`}),` — начальный список свойств (дерево токенов) для обработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`root: string[]`}),` — сегменты базового пути для разрешения относительных ссылок на файлы.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// 1. Подготовка исходных данных и контекста пути
const initialProperties = { 
  button: { type: 'file', value: 'components/button.json' } 
}
const rootPath = ['src', 'tokens']

// 2. Создание экземпляра импортера
const importer = new PropertiesImport(initialProperties, rootPath)

// 3. Запуск процесса разрешения внешних ссылок
const resolvedData = importer.to()
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`to(properties, root): PropertyList`}),` — разрешает и объединяет все внешние ссылки на файлы внутри кластера свойств.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`операции`,children:`Операции`}),`
`,c.jsx(n.h3,{id:`поток-разрешения-внешних-ссылок`,children:`Поток разрешения внешних ссылок`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`PropertiesImport`}),` управляет многоэтапным конвейером разрешения:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Детекция`}),`: При обходе дерева класс ищет элементы, где `,c.jsx(n.code,{children:`value`}),` является строкой, а метаданные типа соответствуют `,c.jsx(n.code,{children:`PropertyType.file`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Парсинг ссылки`}),`: Строка ссылки (например, `,c.jsx(n.code,{children:`theme/colors.json#primary`}),`) разделяется на физический `,c.jsx(n.code,{children:`path`}),` файла и опциональный фрагмент внутренней ссылки `,c.jsx(n.code,{children:`link`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выполнение ввода-вывода`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Одиночный файл`}),`: Читает целевой файл через `,c.jsx(n.code,{children:`PropertiesCache`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Директория`}),`: Сопоставляет все файлы `,c.jsx(n.code,{children:`.json`}),` в папке с дочерними свойствами, названными по имени файлов.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Глубокое извлечение`}),`: Если присутствует идентификатор фрагмента (`,c.jsx(n.code,{children:`#`}),`), класс проходит по прочитанному объекту, чтобы вернуть только запрошенный подпуть.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Стандартизация и рекурсия`}),`: Извлеченные данные передаются в `,c.jsx(n.code,{children:`PropertiesStandard`}),` для нормализации, а затем рекурсивно возвраруются в `,c.jsx(n.code,{children:`to()`}),` для разрешения любых `,c.jsx(n.em,{children:`вложенных`}),` импортов внутри только что включенного файла.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Слияние`}),`: Итоговые данные рекурсивно объединяются с родительской структурой с помощью `,c.jsx(n.code,{children:`replaceRecursive`}),`.`]}),`
`]})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};