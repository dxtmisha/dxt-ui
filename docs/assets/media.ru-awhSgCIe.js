import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/2. Глобальные токены и медиа`}),`
`,c.jsx(t.h1,{id:`глобальные-токены-и-медиа-srcmedia`,children:`Глобальные токены и медиа (src/media)`}),`
`,c.jsxs(t.p,{children:[`Каталог `,c.jsx(t.code,{children:`src/media`}),` предназначен для хранения глобальных дизайн-токенов и медиа-ресурсов (иконок) вашей дизайн-системы. Структура файлов и набор токенов в каждом проекте индивидуальны и зависят от требований вашего дизайна.`]}),`
`,c.jsx(t.h2,{id:`1-структура-каталога`,children:`1. Структура каталога`}),`
`,c.jsx(t.p,{children:`Пример базовой организации:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{children:`src/media/
├── icons/                   # SVG-иконки проекта
│   └── *.svg
├── tokens/                  # JSON-файлы дизайн-токенов (цвета, сетки, отступы и др.)
│   └── *.json
└── properties.json          # Главный файл конфигурации глобальных токенов
`})}),`
`,c.jsx(t.h2,{id:`2-конфигурация-токенов-propertiesjson`,children:`2. Конфигурация токенов (properties.json)`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`src/media/properties.json`}),` объединяет токены проекта, распределяет их по категориям и определяет, как они будут скомпилированы:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ref": {
    "value": {
      "file|ref": "tokens/ref.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "sys": {
    "value": {
      "file|sys": "tokens/sys.json"
    },
    "_type": "var",
    "_category": "root"
  },
  "color": {
    "value": {
      "file|color": "tokens/color.json"
    },
    "_category": "class"
  },
  "dark": {
    "value": {
      "file|dark": "tokens/dark.json"
    },
    "_category": "theme"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"file|<name>": "path.json"`}),` — подключает отдельный JSON-файл с токенами.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_type": "var"`}),` — экспортирует токены в виде CSS-переменных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "root"`}),` — корневые системные переменные.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "class"`}),` — переиспользуемые группы стилей для компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`"_category": "theme"`}),` — токены для переопределения тем оформления (например, темного режима).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`3-добавление-иконок-icons`,children:`3. Добавление иконок (icons)`}),`
`,c.jsx(t.p,{children:`Для добавления новых иконок:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Поместите векторные файлы `,c.jsx(t.code,{children:`.svg`}),` в папку `,c.jsx(t.code,{children:`src/media/icons/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Запустите генерацию:`,`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(t.p,{children:[`Скрипт автоматически найдет все иконки, создаст асинхронный импорт и зарегистрирует их в `,c.jsx(t.code,{children:`Icons`}),`. После этого иконка доступна по имени файла во всех компонентах:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-html`,children:`<d1-button icon="my-icon">Кнопка</d1-button>
`})}),`
`,c.jsx(t.h2,{id:`4-синхронизация`,children:`4. Синхронизация`}),`
`,c.jsx(t.p,{children:`После любых изменений в токенах или добавления иконок запустите команду:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(t.p,{children:[`Команда пересоберет SCSS-миксины, обновит `,c.jsx(t.code,{children:`ui-properties.scss`}),`, подключит иконки и обновит типы.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};