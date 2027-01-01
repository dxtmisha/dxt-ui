import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/2. AI/4. Полный процесс работы`}),`
`,c.jsx(t.h1,{id:`полный-процесс-работы-aidd-workflow`,children:`Полный процесс работы (AIDD Workflow)`}),`
`,c.jsxs(t.p,{children:[`Для поддержания экосистемы AI-Driven Development (AIDD) в актуальном состоянии при разработке и модификации пакетов библиотеки `,c.jsx(t.code,{children:`dxt-ui`}),` необходимо следовать стандартному инженерному циклу.`]}),`
`,c.jsx(t.h2,{id:`шаг-1-разработка-исходного-кода`,children:`Шаг 1: Разработка исходного кода`}),`
`,c.jsx(t.p,{children:`Стандартный процесс реализации логики и интерфейсов внутри монорепозитория:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Создание Vue 3 компонентов строго с `,c.jsx(t.code,{children:`<script setup lang="ts">`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Вынос бизнес-логики и управления состоянием в Composables (`,c.jsx(t.code,{children:`executeUseGlobal`}),`, `,c.jsx(t.code,{children:`executeUseLocal`}),`, `,c.jsx(t.code,{children:`executeUseProvide`}),`).`]}),`
`,c.jsxs(t.li,{children:[`Использование SCSS-миксинов и токенов из `,c.jsx(t.code,{children:`@dxtmisha/styles`}),` без инлайновых стилей и кастомных медиа-запросов.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`шаг-2-документирование-кода-tsdoc--jsdoc`,children:`Шаг 2: Документирование кода (TSDoc / JSDoc)`}),`
`,c.jsx(t.p,{children:`Подготовка публичного API пакета для последующего машинного анализа и генерации AI-метаданных:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`JSDoc-описания`}),` — документируйте классы, методы, функции, свойства и интерфейсы в соответствии с двуязычным стандартом (English / Russian).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Специальные теги`}),` — используйте теги, которые генератор переносит в `,c.jsx(t.code,{children:`ai-types.md`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@example`}),` — канонические примеры вызова методов или компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@note`}),` — архитектурные нюансы, правила инициализации и сайд-эффекты.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@warning`}),` — критические ограничения среды исполнения (например, SSR-безопасность или DOM-only).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`@remarks`}),` — развернутые пояснения сложной инженерной логики.
`,c.jsxs(t.em,{children:[`(Поисковые теги `,c.jsx(t.code,{children:`@keywords`}),` писать вручную не нужно — генератор `,c.jsx(t.code,{children:`dxt-types`}),` с помощью ИИ автоматически сформирует их на Шаге 3).`]})]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`/**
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
`,c.jsx(t.h2,{id:`шаг-3-генерация-типов-и-описаний-пакета`,children:`Шаг 3: Генерация типов и описаний пакета`}),`
`,c.jsx(t.p,{children:`После завершения кодирования запустите генератор определений типов и метаданных в директории пакета:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(t.p,{children:`Команда автоматически:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Скомпилирует `,c.jsx(t.code,{children:`.d.ts`}),` декларации во временную директорию.`]}),`
`,c.jsx(t.li,{children:`Удалит приватные и защищенные поля.`}),`
`,c.jsxs(t.li,{children:[`Сгенерирует компактный файл `,c.jsx(t.code,{children:`ai-types.md`}),` с оптимизированными сигнатурами и тегами `,c.jsx(t.code,{children:`@keywords`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Сформирует файл `,c.jsx(t.code,{children:`ai-description.md`}),` с назначением пакета, триггерами изучения и блоком `,c.jsx(t.code,{children:`## Mandatory Rules`}),` из папки `,c.jsx(t.code,{children:`ai-resources/`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Обновит спецификацию ресурсов MCP в `,c.jsx(t.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`шаг-4-снятие-визуального-контекста-опционально-для-ui`,children:`Шаг 4: Снятие визуального контекста (Опционально для UI)`}),`
`,c.jsxs(t.p,{children:[`Для пакетов компонентов (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`) или визуальных модулей зафиксируйте визуальное состояние:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsxs(t.p,{children:[`Утилита автоматически запустит локальный dev-сервер, перейдет по локальному URL в headless-браузере, сделает снимок страницы (`,c.jsx(t.code,{children:`ai-screenshot/*.webp`}),`), экспортирует DOM-дерево (`,c.jsx(t.code,{children:`screenshot-code.html`}),`) и примененные стили (`,c.jsx(t.code,{children:`screenshot-styles.css`}),`).`]}),`
`,c.jsx(t.h2,{id:`шаг-5-агрегация-глобального-промпта`,children:`Шаг 5: Агрегация глобального промпта`}),`
`,c.jsx(t.p,{children:`Для синхронизации всех изменений в корневом файле контекста выполните в корне монорепозитория:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npm run prompt
`})}),`
`,c.jsxs(t.p,{children:[`Скрипт `,c.jsx(t.code,{children:`dxt-prompt`}),` соберет метаданные всех обновленных пакетов и зависимостей, перезаписав `,c.jsx(t.code,{children:`ai-prompt.md`}),` и `,c.jsx(t.code,{children:`ai-mcp-all-resources.json`}),`.`]}),`
`,c.jsx(t.h2,{id:`шаг-6-постановка-задач-ai-и-сохранение-опыта`,children:`Шаг 6: Постановка задач AI и сохранение опыта`}),`
`,c.jsx(t.p,{children:`При взаимодействии с AI-ассистентом:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Агент читает обновленный `,c.jsx(t.code,{children:`ai-prompt.md`}),` и `,c.jsx(t.code,{children:`ai-types.md`}),`, формируя безошибочный код.`]}),`
`,c.jsxs(t.li,{children:[`При выявлении специфических нюансов разработки используйте триггер `,c.jsx(t.strong,{children:`«Запомни»`}),`, чтобы агент зафиксировал правило в `,c.jsx(t.code,{children:`ai-memory.md`}),` пакета на будущее.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};