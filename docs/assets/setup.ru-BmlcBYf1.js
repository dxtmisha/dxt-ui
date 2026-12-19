import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/1. Подготовка проекта`}),`
`,c.jsx(n.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsx(n.p,{children:`Перед началом проектирования компонентов необходимо подготовить рабочую среду и настроить конфигурационные файлы. Система требует наличия ключевых пакетов экосистемы и специфических настроек сборщика.`}),`
`,c.jsx(n.h2,{id:`1-установка-зависимостей`,children:`1. Установка зависимостей`}),`
`,c.jsxs(n.p,{children:[`Установите полный набор необходимых пакетов `,c.jsx(n.code,{children:`@dxtmisha`}),` с помощью пакетного менеджера:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(n.h2,{id:`2-конфигурация-проекта-designconfigjson`,children:`2. Конфигурация проекта (design.config.json)`}),`
`,c.jsxs(n.p,{children:[`Создайте файл `,c.jsx(n.code,{children:`design.config.json`}),` в корневом каталоге проекта. Этот файл определяет глобальные параметры вашей дизайн-системы, такие как название проекта и язык документации.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "ru"
}
`})}),`
`,c.jsx(n.p,{children:c.jsxs(n.em,{children:[`Примечание: Вы можете использовать свойство `,c.jsx(n.code,{children:`"extends"`}),` для наследования конфигурации от других пакетов.`]})}),`
`,c.jsx(n.h2,{id:`3-настройка-vite-viteconfigts`,children:`3. Настройка Vite (vite.config.ts)`}),`
`,c.jsxs(n.p,{children:[`Для корректной сборки рекомендуется использовать предустановленный объект `,c.jsx(n.code,{children:`viteComponents`}),` из пакета `,c.jsx(n.code,{children:`@dxtmisha/configuration`}),`. Он содержит все необходимые плагины и настройки для работы с компонентами и документацией.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(n.h2,{id:`4-настройка-typescript-tsconfigappjson`,children:`4. Настройка TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(n.p,{children:[`Добавьте поддержку MDX-файлов в конфигурацию TypeScript. Для этого необходимо добавить `,c.jsx(n.code,{children:`@types/mdx`}),` в массив `,c.jsx(n.code,{children:`types`}),` секции `,c.jsx(n.code,{children:`compilerOptions`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(n.h2,{id:`5-добавление-команд-запуска-packagejson`,children:`5. Добавление команд запуска (package.json)`}),`
`,c.jsxs(n.p,{children:[`Добавьте следующие скрипты в ваш `,c.jsx(n.code,{children:`package.json`}),` для автоматизации процессов генерации кода, документации и типизации:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`ui`}),`: Запускает основной цикл генерации UI-компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`wiki-storm`}),`: Генерирует и обновляет файлы для Wiki/Storybook.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`types`}),`: Выполняет полный цикл сборки и обновляет типы данных.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`screenshot`}),`: Запускает визуальное регрессионное тестирование и создание скриншотов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`prepublishOnly`}),`: Выполняет полную сборку, генерацию документации и фиксацию типов перед публикацией пакета.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};