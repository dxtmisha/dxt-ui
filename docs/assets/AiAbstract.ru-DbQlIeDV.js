import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAbstract - Абстрактный базовый класс AI`}),`
`,c.jsx(n.h1,{id:`класс-aiabstract`,children:`Класс AiAbstract`}),`
`,c.jsxs(n.blockquote,{children:[`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Внутренний API.`}),` `,c.jsx(n.code,{children:`AiAbstract`}),` используется внутри `,c.jsx(n.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(n.p,{children:`Абстрактный базовый класс, предназначенный для обеспечения общей механики различных интеграций с ИИ. Он управляет накоплением промптов, выбором моделей и предоставляет унифицированный рабочий процесс для получения ответов от различных провайдеров ИИ.`}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Накопление промптов`}),` — механизмы для сбора и компоновки контекста запроса перед его отправкой в модель.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление моделями`}),` — простое переключение между различными моделями ИИ в рамках одного экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Унифицированный процесс`}),` — стандартизированный метод `,c.jsx(n.code,{children:`generate`}),`, который нормализует процесс получения ответа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Поддержка изображений и контента`}),` — встроенные методы для накопления изображений и дополнительного текстового содержимого для мультимодальных моделей.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Chainable API`}),` — большинство методов настройки поддерживают цепочку вызовов (чейнинг) для удобства разработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Точки расширения`}),` — четкие хуки реализации (`,c.jsx(n.code,{children:`init`}),`, `,c.jsx(n.code,{children:`response`}),`, `,c.jsx(n.code,{children:`toImages`}),`, `,c.jsx(n.code,{children:`toContents`}),`) для конкретных сервисов ИИ (например, OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[`Поскольку `,c.jsx(n.code,{children:`AiAbstract`}),` является абстрактным классом, его нельзя инициализировать напрямую. Вы должны использовать конкретную реализацию (например, `,c.jsx(n.code,{children:`AiOpenAI`}),` или `,c.jsx(n.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`key: string`}),` — API-ключ для сервиса ИИ.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'gpt-4o').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`config: Record<string, any>`}),` — объект дополнительной конфигурации (по умолчанию `,c.jsx(n.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Пример использования конкретной реализации
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Добавление контекста
ai.addPrompt('Вы — полезный помощник.')
  .addContent('Объясните квантовую физику простыми словами.')

// Генерация ответа
const response = await ai.generate('Сделайте акцент на корпускулярно-волновом дуализме.')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getImages(): AiImageList`}),` — Возвращает список накопленных изображений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getContents(): string[]`}),` — Возвращает список накопленного дополнительного содержимого.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsx(n.p,{children:`Методы этой группы поддерживают цепочку вызовов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setKey(key: string): this`}),` — Устанавливает или переключает API-ключ. Переинициализирует клиент, если он уже активен.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setModel(model: string): this`}),` — Переключает текущую модель для генерации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setConfig(config: Record<string, any>): this`}),` — Устанавливает или обновляет объект конфигурации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addPrompt(prompt: string): void`}),` — Добавляет новую строку в постоянный буфер промпта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addImage(image: AiImageItem): this`}),` — Добавляет изображение в список накопления.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addContent(content: string): this`}),` — Добавляет текстовый контент в список накопления.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`generate(contents: string): Promise<string>`}),` — Основной метод для запуска генерации ИИ. Объединяет накопленный промпт с переданной строкой и вызывает конкретную реализацию.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetImages(): this`}),` — Очищает список накопленных изображений.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetContents(): this`}),` — Очищает список накопленного содержимого.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`resetPrompt(): void`}),` — Полностью очищает постоянный префикс промпта.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`абстрактные-методы-для-реализации`,children:`Абстрактные методы (Для реализации)`}),`
`,c.jsxs(n.p,{children:[`При наследовании от `,c.jsx(n.code,{children:`AiAbstract`}),` необходимо реализовать следующие защищенные методы:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`init(): void`}),` — Обработка инициализации клиента, аутентификации и настройки транспорта.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toImages(): void`}),` — Логика преобразования накопленных изображений в формат, специфичный для провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`toContents(): void`}),` — Логика преобразования накопленного содержимого в формат, специфичный для провайдера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Основная логика вызова конкретной модели ИИ и возврата результата в виде строки.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(n.p,{children:[`Массив объектов `,c.jsx(n.code,{children:`AiImageItem`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(n.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(n.p,{children:`Представляет изображение в формате base64.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`mime: string`}),` — MIME-тип изображения (например, 'image/png').`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`base64: string`}),` — данные изображения в кодировке base64.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};