import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/6. Внедрение в библиотеку`}),`
`,c.jsx(n.h1,{id:`внедрение-aidd-в-библиотеку-и-пакеты`,children:`Внедрение AIDD в библиотеку и пакеты`}),`
`,c.jsx(n.p,{children:`Для того чтобы библиотека компонентов, UI-кит или набор утилит могли полноценно взаимодействовать с AI-ассистентами в парадигме AI-Driven Development (AIDD), пакет должен самостоятельно поставлять структурированные машиночитаемые метаданные.`}),`
`,c.jsxs(n.p,{children:[`При установке такой библиотеки в проект ассистент автоматически получает доступ к выжимке публичных типов (`,c.jsx(n.code,{children:`ai-types.md`}),`), архитектурному профилю (`,c.jsx(n.code,{children:`ai-description.md`}),`), специализированным регламентам (`,c.jsx(n.code,{children:`ai-resources/`}),`), визуальным снимкам (`,c.jsx(n.code,{children:`ai-screenshot/`}),`) и MCP-ресурсам (`,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`). Это позволяет ИИ использовать библиотеку с нулевыми галлюцинациями и без необходимости вручную передавать исходный код в чат.`]}),`
`,c.jsx(n.h2,{id:`шаг-1-установка-пакета-скриптов`,children:`Шаг 1: Установка пакета скриптов`}),`
`,c.jsxs(n.p,{children:[`Установите пакет `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` в `,c.jsx(n.code,{children:`devDependencies`}),` вашей библиотеки:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm install @dxtmisha/scripts --save-dev
`})}),`
`,c.jsx(n.h2,{id:`шаг-2-настройка-конфигурационного-файла-designconfigjson`,children:`Шаг 2: Настройка конфигурационного файла design.config.json`}),`
`,c.jsxs(n.p,{children:[`Все процессы генерации AI-метаданных управляются через конфигурационный файл `,c.jsx(n.code,{children:`design.config.json`}),` в корне библиотеки (или через механизм наследования `,c.jsx(n.code,{children:`"extends"`}),`).`]}),`
`,c.jsx(n.p,{children:`Конфигурация создается исключительно на стороне библиотеки и определяет параметры подключения к ИИ-провайдеру для форматирования сигнатур и JSDoc:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "aiType": "gemini",
  "aiModel": "gemini-3.7-flash",
  "aiKey": "AIzaSy...",
  "aiConfig": {
    "temperature": 0.2
  }
}
`})}),`
`,c.jsx(n.p,{children:`Параметры конфигурации:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiType`})}),` — поддерживаемый провайдер ИИ: `,c.jsx(n.code,{children:`gemini`}),` (включая `,c.jsx(n.code,{children:`gemini-cli`}),`), `,c.jsx(n.code,{children:`openai`}),`, `,c.jsx(n.code,{children:`claude`}),` (включая `,c.jsx(n.code,{children:`claude-cli`}),` и `,c.jsx(n.code,{children:`claude-agent`}),`), а также `,c.jsx(n.code,{children:`zai`}),` (Zhipu AI).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiModel`})}),` — идентификатор используемой модели (например, `,c.jsx(n.code,{children:`gemini-3.7-flash`}),`, `,c.jsx(n.code,{children:`gpt-4o`}),`, `,c.jsx(n.code,{children:`claude-3-7-sonnet`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiKey`})}),` — API-ключ выбранного ИИ-провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`aiConfig`})}),` — дополнительные параметры генерации (например, температура отклика `,c.jsx(n.code,{children:`temperature: 0.2`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-3-настройка-сборочных-скриптов-в-packagejson`,children:`Шаг 3: Настройка сборочных скриптов в package.json`}),`
`,c.jsxs(n.p,{children:[`Добавьте команды генерации типов и визуального контекста в секцию `,c.jsx(n.code,{children:`scripts`}),` файла `,c.jsx(n.code,{children:`package.json`}),` библиотеки:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "build": "vite build && vue-tsc --emitDeclarationOnly",
    "types": "npm run build && dxt-types",
    "types:save": "dxt-types-save",
    "screenshot": "dxt-screenshot"
  }
}
`})}),`
`,c.jsxs(n.p,{children:[`Критически важное правило: сборка бандла перед генерацией типов. Команда `,c.jsx(n.code,{children:`dxt-types`}),` ставится строго после команды сборки бандла (`,c.jsx(n.code,{children:`npm run build && dxt-types`}),`).`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Почему это необходимо:`}),` ИИ-генератор анализирует именно скомпилированный финальный пакет. Скомпилированный бандл компактнее сырых исходников: в нем нет промежуточного мусора, приватной вспомогательной логики и неэкспортируемых сущностей. Анализ готового бандла позволяет сформировать максимально чистый и точный контракт публичного API.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Назначение команд:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run types`})}),` — полная компиляция типов, очистка AST от приватных полей, обращение к ИИ для оптимизации JSDoc и генерация файлов `,c.jsx(n.code,{children:`ai-types.md`}),`, `,c.jsx(n.code,{children:`ai-description.md`}),` и `,c.jsx(n.code,{children:`ai-mcp-resources.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run types:save`})}),` — быстрое обновление метаданных и MCP-ресурсов из существующего кэша типов без повторных сетевых вызовов к API ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`npm run screenshot`})}),` — запуск dev-сервера в headless-браузере, создание скриншотов компонентов (`,c.jsx(n.code,{children:`ai-screenshot/*.webp`}),`), дампа DOM (`,c.jsx(n.code,{children:`screenshot-code.html`}),`) и стилей (`,c.jsx(n.code,{children:`screenshot-styles.css`}),`) для мультимодальных ИИ-моделей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-4-подготовка-метаданных-кода-и-специализированных-гайдов`,children:`Шаг 4: Подготовка метаданных кода и специализированных гайдов`}),`
`,c.jsx(n.p,{children:`Качественная работа ИИ с библиотекой строится на грамотном оформлении исходного кода и сопутствующих инструкций:`}),`
`,c.jsx(n.h3,{id:`1-jsdoc-документирование-специальные-теги-и-автоматические-keywords`,children:`1. JSDoc-документирование (Специальные теги и автоматические @keywords)`}),`
`,c.jsx(n.p,{children:`Для всех публичных методов, функций, интерфейсов и компонентов добавляйте понятные JSDoc-комментарии:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@example`})}),` — практические примеры вызова методов или шаблонов компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@note`})}),` — архитектурные нюансы, правила жизненного цикла и сайд-эффекты.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@warning`})}),` — ограничения среды выполнения (например, только для браузера или запрет на вызов в шаблоне).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@remarks`})}),` — пояснения сложной инженерной логики.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Автоматическая генерация `,c.jsx(n.code,{children:`@keywords`}),`:`]}),` Поисковые теги и синонимы (`,c.jsx(n.code,{children:`@keywords`}),`) `,c.jsx(n.strong,{children:`генерирует сам ИИ`}),` при выполнении `,c.jsx(n.code,{children:`npm run types`}),` (`,c.jsx(n.code,{children:`dxt-types`}),`). Разработчику не нужно писать их вручную: языковая модель сама анализирует назначение функции и дополняет сигнатуру в `,c.jsx(n.code,{children:`ai-types.md`}),` ассоциативными ключами для быстрого поиска агентами.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`/**
 * Executes a localized HTTP request with automatic session token binding.
 *
 * Выполняет локализованный HTTP-запрос с автоматической привязкой токена сессии.
 * @example
 * const user = await fetchApi<UserProfile>('/api/user/me')
 *
 * @note Automatically attaches Bearer token from active session storage.
 * @warning Do not invoke directly in component template render cycle.
 * @param url request endpoint URL / URL адрес эндпоинта
 * @param options request options / параметры запроса
 * @returns parsed response data / распарсенные данные ответа
 */
export async function fetchApi<T>(url: string, options?: RequestOptions): Promise<T>;
`})}),`
`,c.jsx(n.h3,{id:`2-архитектурный-манифест-библиотеки-ai-docmd`,children:`2. Архитектурный манифест библиотеки (ai-doc.md)`}),`
`,c.jsxs(n.p,{children:[`Создайте файл `,c.jsx(n.code,{children:`ai-doc.md`}),` в корне библиотеки. В нем описываются фундаментальные правила написания кода с использованием данного пакета:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Архитектурная философия (например: «все компоненты чисто презентационные, логика выносится в composables»).`}),`
`,c.jsx(n.li,{children:`Обязательные соглашения и запреты (например: «запрещено использовать сырые HEX-цвета, использовать только токены»).`}),`
`,c.jsxs(n.li,{children:[`При генерации документации содержимое `,c.jsx(n.code,{children:`ai-doc.md`}),` автоматически встраивается в `,c.jsx(n.code,{children:`ai-description.md`}),` и попадает в сводный `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-специализированные-регламенты-ai-resources`,children:`3. Специализированные регламенты (ai-resources/)`}),`
`,c.jsxs(n.p,{children:[`Выносите узкопрофильные стандарты в отдельные файлы в папку `,c.jsx(n.code,{children:`ai-resources/`}),` пакета (например, `,c.jsx(n.code,{children:`ai-resources/colors.md`}),`, `,c.jsx(n.code,{children:`ai-resources/skeleton.md`}),`, `,c.jsx(n.code,{children:`ai-resources/storage.md`}),`):`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Описывайте правила по принципу «Антипаттерн vs Рекомендуемый паттерн».`}),`
`,c.jsxs(n.li,{children:[`Скрипт `,c.jsx(n.code,{children:`dxt-types`}),` автоматически проанализирует эти файлы и сформирует блок `,c.jsx(n.code,{children:`## Mandatory Rules`}),` в `,c.jsx(n.code,{children:`ai-description.md`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`шаг-5-настройка-gitignore-библиотеки`,children:`Шаг 5: Настройка .gitignore библиотеки`}),`
`,c.jsx(n.p,{children:`Сгенерированные артефакты типов и временные директории компиляции должны быть исключены из Git:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-gitignore`,children:`ai-types.md
ai-description.md
ai-types-temp
ai-tmp
ai-mcp-resources.json
`})}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Важное правило:`}),` Файл `,c.jsx(n.code,{children:`ai-doc.md`}),` и папка `,c.jsx(n.code,{children:`ai-resources/`}),` `,c.jsx(n.strong,{children:`не должны`}),` добавляться в `,c.jsx(n.code,{children:`.gitignore`}),` — они пишутся вручную, содержат ключевые архитектурные правила и должны фиксироваться в системе контроля версий Git.`]}),`
`,c.jsx(n.h2,{id:`шаг-6-запуск-генерации-и-проверка-артефактов`,children:`Шаг 6: Запуск генерации и проверка артефактов`}),`
`,c.jsx(n.p,{children:`Выполните сборку типов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run types
`})}),`
`,c.jsx(n.p,{children:`После выполнения команды в корне пакета появятся:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-types.md`})}),` — оптимизированная выжимка всех публичных типов и функций с тегами `,c.jsx(n.code,{children:`@keywords`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-description.md`})}),` — профиль библиотеки с описанием возможностей и блоком `,c.jsx(n.code,{children:`## Mandatory Rules`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`ai-mcp-resources.json`})}),` — манифест ресурсов для протокола Model Context Protocol.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Если библиотека содержит UI-компоненты, запустите генерацию скриншотов:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`,c.jsx(n.h2,{id:`шаг-7-публикация-и-распространение-пакета`,children:`Шаг 7: Публикация и распространение пакета`}),`
`,c.jsx(n.p,{children:`Чтобы потребители вашей библиотеки (проекты и другие разработчики) получали готовую AI-инфраструктуру «из коробки», убедитесь, что файлы метаданных включаются в публикуемый пакет.`}),`
`,c.jsxs(n.p,{children:[`Проверьте секцию `,c.jsx(n.code,{children:`files`}),` в `,c.jsx(n.code,{children:`package.json`}),` библиотеки:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "files": [
    "dist",
    "ai-types.md",
    "ai-description.md",
    "ai-resources",
    "ai-screenshot",
    "ai-mcp-resources.json",
    "ai-doc.md"
  ]
}
`})}),`
`,c.jsxs(n.p,{children:[`При установке опубликованного пакета в любое клиентское приложение команда `,c.jsx(n.code,{children:`dxt-prompt`}),` автоматически обнаружит `,c.jsx(n.code,{children:`ai-description.md`}),` и подключит контракты библиотеки в единый `,c.jsx(n.code,{children:`ai-prompt.md`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};