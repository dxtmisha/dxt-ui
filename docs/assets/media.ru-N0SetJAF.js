import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/2. Глобальные токены и медиа`}),`
`,c.jsx(n.h1,{id:`глобальные-токены-и-медиа-srcmedia`,children:`Глобальные токены и медиа (src/media)`}),`
`,c.jsxs(n.p,{children:[`Каталог `,c.jsx(n.code,{children:`src/media`}),` предназначен для хранения глобальных дизайн-токенов и медиа-ресурсов (иконок) вашей дизайн-системы. Структура файлов и набор токенов в каждом проекте индивидуальны и зависят от требований вашего дизайна.`]}),`
`,c.jsx(n.h2,{id:`1-структура-каталога`,children:`1. Структура каталога`}),`
`,c.jsx(n.p,{children:`Пример базовой организации:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{children:`src/media/
├── icons/                   # SVG-иконки проекта
│   └── *.svg
├── tokens/                  # JSON-файлы дизайн-токенов (цвета, сетки, отступы и др.)
│   └── *.json
└── properties.json          # Главный файл конфигурации глобальных токенов
`})}),`
`,c.jsx(n.h2,{id:`2-конфигурация-токенов-propertiesjson`,children:`2. Конфигурация токенов (properties.json)`}),`
`,c.jsxs(n.p,{children:[`Файл `,c.jsx(n.code,{children:`src/media/properties.json`}),` объединяет токены проекта, распределяет их по категориям и определяет, как они будут скомпилированы:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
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
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"file|<name>": "path.json"`}),` — подключает отдельный JSON-файл с токенами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_type": "var"`}),` — экспортирует токены в виде CSS-переменных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "root"`}),` — корневые системные переменные.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "class"`}),` — переиспользуемые группы стилей для компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`"_category": "theme"`}),` — токены для переопределения тем оформления (например, темного режима).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`3-добавление-иконок-icons`,children:`3. Добавление иконок (icons)`}),`
`,c.jsx(n.p,{children:`Для добавления новых иконок:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`Поместите векторные файлы `,c.jsx(n.code,{children:`.svg`}),` в папку `,c.jsx(n.code,{children:`src/media/icons/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Запустите генерацию:`,`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`]}),`
`]}),`
`,c.jsxs(n.p,{children:[`Скрипт автоматически найдет все иконки, создаст асинхронный импорт и зарегистрирует их в `,c.jsx(n.code,{children:`Icons`}),`. После этого иконка доступна по имени файла во всех компонентах:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-html`,children:`<d1-button icon="my-icon">Кнопка</d1-button>
`})}),`
`,c.jsx(n.h2,{id:`4-синхронизация`,children:`4. Синхронизация`}),`
`,c.jsx(n.p,{children:`После любых изменений в токенах или добавления иконок запустите команду:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run ui
`})}),`
`,c.jsxs(n.p,{children:[`Команда пересоберет SCSS-миксины, обновит `,c.jsx(n.code,{children:`ui-properties.scss`}),`, подключит иконки и обновит типы.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};