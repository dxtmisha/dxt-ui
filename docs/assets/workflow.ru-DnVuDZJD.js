import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/4. Полный процесс работы`}),`
`,c.jsx(n.h1,{id:`полный-процесс-работы-aidd-workflow`,children:`Полный процесс работы (AIDD Workflow)`}),`
`,c.jsxs(n.p,{children:[`Для поддержания экосистемы AI-Driven Development (AIDD) в актуальном состоянии при разработке и модификации пакетов библиотеки `,c.jsx(n.code,{children:`dxt-ui`}),` необходимо следовать стандартному инженерному циклу.`]}),`
`,c.jsx(n.h2,{id:`шаг-1-разработка-исходного-кода`,children:`Шаг 1: Разработка исходного кода`}),`
`,c.jsx(n.p,{children:`Стандартный процесс реализации логики и интерфейсов внутри монорепозитория:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Создание Vue 3 компонентов строго с `,c.jsx(n.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Вынос бизнес-логики и управления состоянием в Composables (`,c.jsx(n.code,{children:`executeUseGlobal`}),`, `,c.jsx(n.code,{children:`executeUseLocal`}),`, `,c.jsx(n.code,{children:`executeUseProvide`}),`).`]}),`
`,c.jsxs(n.li,{children:[`Использование SCSS-миксинов и токенов из `,c.jsx(n.code,{children:`@dxtmisha/styles`}),` без инлайновых стилей и кастомных медиа-запросов.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-2-документирование-кода-tsdoc--jsdoc`,children:`Шаг 2: Документирование кода (TSDoc / JSDoc)`}),`
`,c.jsx(n.p,{children:`Подготовка публичного API пакета для последующего машинного анализа и генерации AI-метаданных:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`JSDoc-описания`}),` — документируйте классы, методы, функции, свойства и интерфейсы в соответствии с двуязычным стандартом (English / Russian).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Специальные теги`}),` — используйте теги, которые генератор переносит в `,c.jsx(n.code,{children:`ai-types.md`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@example`}),` — канонические примеры вызова методов или компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@note`}),` — архитектурные нюансы, правила инициализации и сайд-эффекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@warning`}),` — критические ограничения среды исполнения (например, SSR-безопасность или DOM-only).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`@remarks`}),` — развернутые пояснения сложной инженерной логики.
`,c.jsxs(n.em,{children:[`(Поисковые теги `,c.jsx(n.code,{children:`@keywords`}),` писать вручную не нужно — генератор `,c.jsx(n.code,{children:`dxt-types`}),` с помощью ИИ автоматически сформирует их на Шаге 3).`]})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
 * Executes a localized HTTP request with automatic session token binding and error center routing.
 *
 * Выполняет локализованный HTTP-запрос с автоматической привязкой токена сессии и маршрутизацией через центр ошибок.
 * @example
 * const data = await apiRequest.get('/user/profile')
 *
 * @note Automatically attaches Bearer authorization headers when session token is active.
 * @warning Do not call directly in component templates; use executeUseLocal service wrappers.
 * @param url request endpoint url / url адрес эндпоинта запроса
 * @param options request configuration / конфигурация запроса
 * @returns parsed response data / распарсенные данные ответа
 */
export async function fetchApi<T>(url: string, options?: RequestOptions): Promise<T> {
  // ...
}
`})}),`
`,c.jsx(n.h2,{id:`шаг-3-генерация-типов-и-описаний-пакета`,children:`Шаг 3: Генерация типов и описаний пакета`}),`
`,c.jsx(n.p,{children:`После завершения кодирования запустите генератор определений типов и метаданных в директории пакета:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(n.p,{children:`Команда автоматически:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Скомпилирует `,c.jsx(n.code,{children:`.d.ts`}),` декларации во временную директорию.`]}),`
`,c.jsx(n.li,{children:`Удалит приватные и защищенные поля.`}),`
`,c.jsxs(n.li,{children:[`Сгенерирует компактный файл `,c.jsx(n.code,{children:`ai-types.md`}),` с оптимизированными сигнатурами и тегами `,c.jsx(n.code,{children:`@keywords`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Сформирует файл `,c.jsx(n.code,{children:`ai-description.md`}),` с назначением пакета, триггерами изучения и блоком `,c.jsx(n.code,{children:`## Mandatory Rules`}),` из папки `,c.jsx(n.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Обновит спецификацию ресурсов MCP в `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-4-снятие-визуального-контекста-опционально-для-ui`,children:`Шаг 4: Снятие визуального контекста (Опционально для UI)`}),`
`,c.jsxs(n.p,{children:[`Для пакетов компонентов (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`) или визуальных модулей зафиксируйте визуальное состояние:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsxs(n.p,{children:[`Утилита автоматически запустит локальный dev-сервер, перейдет по локальному URL в headless-браузере, сделает снимок страницы (`,c.jsx(n.code,{children:`ai-screenshot/*.webp`}),`), экспортирует DOM-дерево (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) и примененные стили (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`).`]}),`
`,c.jsx(n.h2,{id:`шаг-5-агрегация-глобального-промпта`,children:`Шаг 5: Агрегация глобального промпта`}),`
`,c.jsx(n.p,{children:`Для синхронизации всех изменений в корневом файле контекста выполните в корне монорепозитория:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(n.p,{children:[`Скрипт `,c.jsx(n.code,{children:`dxt-prompt`}),` соберет метаданные всех обновленных пакетов и зависимостей, перезаписав `,c.jsx(n.code,{children:`ai-prompt.md`}),` и `,c.jsx(n.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(n.h2,{id:`шаг-6-постановка-задач-ai-и-сохранение-опыта`,children:`Шаг 6: Постановка задач AI и сохранение опыта`}),`
`,c.jsx(n.p,{children:`При взаимодействии с AI-ассистентом:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Агент читает обновленный `,c.jsx(n.code,{children:`ai-prompt.md`}),` и `,c.jsx(n.code,{children:`ai-types.md`}),`, формируя безошибочный код.`]}),`
`,c.jsxs(n.li,{children:[`При выявлении специфических нюансов разработки используйте триггер `,c.jsx(n.strong,{children:`«Запомни»`}),`, чтобы агент зафиксировал правило в `,c.jsx(n.code,{children:`ai-memory.md`}),` пакета на будущее.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};