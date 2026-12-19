import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-component - Генерация базовой структуры компонентов`}),`
`,c.jsx(n.h1,{id:`dxt-component`,children:`dxt-component`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-component`}),` обеспечивает автоматическую генерацию базовой структуры (скаффолдинг) новых компонентов дизайн-системы. Инструмент использует классы `,c.jsx(n.code,{children:`ComponentCreator`}),` и `,c.jsx(n.code,{children:`ComponentItem`}),` для автоматического обнаружения пустых папок внутри `,c.jsx(n.code,{children:`src/components/`}),` и создания полного набора шаблонных файлов для каждого нового компонента.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование директорий`}),`: Рекурсивно сканирует `,c.jsx(n.code,{children:`src/components/`}),` и находит все пустые папки компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Полная генерация шаблонов`}),`: Разворачивает 8 обязательных файлов компонента, включая код Vue SFC, TypeScript-типы, входные точки, Storybook MDX/Stories и промпты для ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая замена плейсхолдеров`}),`: Автоматически подставляет имя компонента (в PascalCase и kebab-case), имя текущего проекта из `,c.jsx(n.code,{children:`package.json`}),` и относительный путь.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление правами файлов`}),`: Автоматически устанавливает корректные права доступа для созданных файлов через `,c.jsx(n.code,{children:`PropertiesFile.chmod`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поиск пустых директорий`}),`: Класс `,c.jsx(n.code,{children:`ComponentCreator`}),` сканирует директорию `,c.jsx(n.code,{children:`src/components/`}),` через `,c.jsx(n.code,{children:`PropertiesFile.readDirOnlyRecursive`}),` и фильтрует папки, в которых нет файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инициализация генератора`}),`: Для каждой пустой папки создается экземпляр `,c.jsx(n.code,{children:`ComponentItem`}),`, который загружает набор встроенных шаблонов (`,c.jsx(n.code,{children:`componentDocTemplates`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Подстановка контекстных данных`}),`: Выполняется строковая замена плейсхолдеров:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`ComponentDoc`}),` -> имя компонента в PascalCase (например, `,c.jsx(n.code,{children:`Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`component-doc`}),` -> имя компонента в kebab-case (например, `,c.jsx(n.code,{children:`button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[project]`}),` -> имя пакета из `,c.jsx(n.code,{children:`package.json`}),` (например, `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[path]`}),` -> относительный путь к компоненту (например, `,c.jsx(n.code,{children:`src/components/Button`}),`)`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`_.gitignore.txt`}),` -> `,c.jsx(n.code,{children:`.gitignore`})]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запись файлов`}),`: Сгенерированные файлы записываются в целевую папку компонента с установкой прав доступа.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Создайте пустую папку для нового компонента в `,c.jsx(n.code,{children:`src/components/`}),` (например, `,c.jsx(n.code,{children:`src/components/Badge`}),`) и выполните команду:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-component
`})}),`
`,c.jsxs(n.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(n.code,{children:`package.json`}),` пакета:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "component": "dxt-component"
  }
}
`})}),`
`,c.jsx(n.h2,{id:`структура-генерируемых-файлов`,children:`Структура генерируемых файлов`}),`
`,c.jsx(n.p,{children:`Для каждого обнаруженного компонента создаются 8 файлов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`[ComponentName].vue`}),` — Базовый Vue 3 SFC шаблон с `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`, типизацией и базовым `,c.jsx(n.code,{children:`<style lang="scss">`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`index.ts`}),` — Точка входа компонента с именованным экспортом (`,c.jsx(n.code,{children:`export const [ComponentName]`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`types.ts`}),` — Интерфейсы TypeScript для `,c.jsx(n.code,{children:`Props`}),`, `,c.jsx(n.code,{children:`Emits`}),`, `,c.jsx(n.code,{children:`Slots`}),` и свойств по умолчанию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`materials/prompt.md`}),` — Системные инструкции и промпт для ИИ по материалам компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`subcomponents/.gitignore`}),` — Файл исключений для директории вложенных подкомпонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].mdx`}),` — Готовый файл документации Storybook в формате MDX.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/[ComponentName].stories.ts`}),` — Конфигурация историй Storybook Vue 3 с превью компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`wiki/prompt.md`}),` — Системные инструкции и промпт для документирования компонента в Wiki.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};