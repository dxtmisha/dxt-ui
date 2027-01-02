import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/1. Подготовка проекта`}),`
`,c.jsx(t.h1,{id:`подготовка-проекта`,children:`Подготовка проекта`}),`
`,c.jsx(t.p,{children:`Перед началом проектирования компонентов необходимо подготовить рабочую среду и настроить конфигурационные файлы. Система требует наличия ключевых пакетов экосистемы и специфических настроек сборщика.`}),`
`,c.jsx(t.h2,{id:`1-установка-зависимостей`,children:`1. Установка зависимостей`}),`
`,c.jsxs(t.p,{children:[`Установите полный набор необходимых пакетов `,c.jsx(t.code,{children:`@dxtmisha`}),` с помощью пакетного менеджера:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm install @dxtmisha/configuration @dxtmisha/constructor @dxtmisha/functional @dxtmisha/functional-basic @dxtmisha/media @dxtmisha/styles @dxtmisha/scripts @dxtmisha/test @dxtmisha/wiki
`})}),`
`,c.jsx(t.h2,{id:`2-конфигурация-проекта-designconfigjson`,children:`2. Конфигурация проекта (design.config.json)`}),`
`,c.jsxs(t.p,{children:[`Создайте файл `,c.jsx(t.code,{children:`design.config.json`}),` в корневом каталоге проекта. Этот файл определяет глобальные параметры вашей дизайн-системы, такие как название проекта и язык документации.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "project": "Ui",
  "name": "my-design",
  "wikiLanguage": "ru"
}
`})}),`
`,c.jsx(t.p,{children:c.jsxs(t.em,{children:[`Примечание: Вы можете использовать свойство `,c.jsx(t.code,{children:`"extends"`}),` для наследования конфигурации от других пакетов.`]})}),`
`,c.jsx(t.h2,{id:`3-настройка-vite-viteconfigts`,children:`3. Настройка Vite (vite.config.ts)`}),`
`,c.jsxs(t.p,{children:[`Для корректной сборки рекомендуется использовать предустановленный объект `,c.jsx(t.code,{children:`viteComponents`}),` из пакета `,c.jsx(t.code,{children:`@dxtmisha/configuration`}),`. Он содержит все необходимые плагины и настройки для работы с компонентами и документацией.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { viteComponents } from '@dxtmisha/configuration/viteComponents'

// https://vite.dev/config/
export default viteComponents
`})}),`
`,c.jsx(t.h2,{id:`4-настройка-typescript-tsconfigappjson`,children:`4. Настройка TypeScript (tsconfig.app.json)`}),`
`,c.jsxs(t.p,{children:[`Добавьте поддержку MDX-файлов в конфигурацию TypeScript. Для этого необходимо добавить `,c.jsx(t.code,{children:`@types/mdx`}),` в массив `,c.jsx(t.code,{children:`types`}),` секции `,c.jsx(t.code,{children:`compilerOptions`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "compilerOptions": {
    "types": [
      "@types/mdx"
    ]
  }
}
`})}),`
`,c.jsx(t.h2,{id:`5-добавление-команд-запуска-packagejson`,children:`5. Добавление команд запуска (package.json)`}),`
`,c.jsxs(t.p,{children:[`Добавьте следующие скрипты в ваш `,c.jsx(t.code,{children:`package.json`}),` для автоматизации процессов генерации кода, документации и типизации:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "ui": "dxt-ui",
    "wiki-storm": "dxt-wiki-storm",
    "types": "npm run ui && npm run build && npm run wiki-storm && dxt-types",
    "screenshot": "dxt-screenshot",
    "prepublishOnly": "npm run ui && npm run build && npm run wiki-storm && dxt-types-save"
  }
}
`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`ui`}),`: Запускает основной цикл генерации UI-компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`wiki-storm`}),`: Генерирует и обновляет файлы для Wiki/Storybook.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`types`}),`: Выполняет полный цикл сборки и обновляет типы данных.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`screenshot`}),`: Запускает визуальное регрессионное тестирование и создание скриншотов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`prepublishOnly`}),`: Выполняет полную сборку, генерацию документации и фиксацию типов перед публикацией пакета.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};