import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-component - Генерация базовой структуры компонентов`}),`
`,c.jsx(t.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-component`}),` обеспечивает автоматическую генерацию базовой структуры (скаффолдинг) новых компонентов дизайн-системы. Инструмент использует классы `,c.jsx(t.code,{children:`ComponentCreator`}),` и `,c.jsx(t.code,{children:`ComponentItem`}),` для автоматического обнаружения пустых папок внутри `,c.jsx(t.code,{children:`src/components/`}),` и создания полного набора шаблонных файлов для каждого нового компонента.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование директорий`}),`: Рекурсивно сканирует `,c.jsx(t.code,{children:`src/components/`}),` и находит все пустые папки компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Полная генерация шаблонов`}),`: Разворачивает 8 обязательных файлов компонента, включая код Vue SFC, TypeScript-типы, входные точки, Storybook MDX/Stories и промпты для ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая замена плейсхолдеров`}),`: Автоматически подставляет имя компонента (в PascalCase и kebab-case), имя текущего проекта из `,c.jsx(t.code,{children:`package.json`}),` и относительный путь.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление правами файлов`}),`: Автоматически устанавливает корректные права доступа для созданных файлов через `,c.jsx(t.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поиск пустых директорий`}),`: Класс `,c.jsx(t.code,{children:`ComponentCreator`}),` сканирует директорию `,c.jsx(t.code,{children:`src/components/`}),` через `,c.jsx(t.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` и фильтрует папки, в которых нет файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инициализация генератора`}),`: Для каждой пустой папки создается экземпляр `,c.jsx(t.code,{children:`ComponentItem`}),`, который загружает набор встроенных шаблонов (`,c.jsx(t.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Подстановка контекстных данных`}),`: Выполняется строковая замена плейсхолдеров:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`ComponentDoc`}),` -> имя компонента в PascalCase (например, `,c.jsx(t.code,{children:`Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`component-doc`}),` -> имя компонента в kebab-case (например, `,c.jsx(t.code,{children:`button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[project]`}),` -> имя пакета из `,c.jsx(t.code,{children:`package.json`}),` (например, `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[path]`}),` -> относительный путь к компоненту (например, `,c.jsx(t.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(t.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запись файлов`}),`: Сгенерированные файлы записываются в целевую папку компонента с установкой прав доступа.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Создайте пустую папку для нового компонента в `,c.jsx(t.code,{children:`src/components/`}),` (например, `,c.jsx(t.code,{children:`src/components/Badge`}),`) и выполните команду:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(t.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(t.code,{children:`package.json`}),` пакета:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(t.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(t.p,{children:`Для каждого обнаруженного компонента создаются 8 файлов:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`[ComponentName].vue`}),` — Базовый Vue 3 SFC шаблон с `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`, типизацией и базовым `,c.jsx(t.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`index.ts`}),` — Точка входа компонента с именованным экспортом (`,c.jsx(t.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`types.ts`}),` — Интерфейсы TypeScript для `,c.jsx(t.code,{children:`Props`}),`, `,c.jsx(t.code,{children:`Emits`}),`, `,c.jsx(t.code,{children:`Slots`}),` и свойств по умолчанию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`materials/prompt.md`}),` — Системные инструкции и промпт для ИИ по материалам компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`subcomponents/.gitignore`}),` — Файл исключений для директории вложенных подкомпонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].mdx`}),` — Готовый файл документации Storybook в формате MDX.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/[ComponentName].stories.ts`}),` — Конфигурация историй Storybook Vue 3 с превью компонента.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`wiki/prompt.md`}),` — Системные инструкции и промпт для документирования компонента в Wiki.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};