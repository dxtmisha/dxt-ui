import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={blockquote:`blockquote`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/AiAbstract - Абстрактный базовый класс AI`}),`
`,c.jsx(t.h1,{id:`класс-aiabstract`,children:`Класс AiAbstract`}),`
`,c.jsxs(t.blockquote,{children:[`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Внутренний API.`}),` `,c.jsx(t.code,{children:`AiAbstract`}),` используется внутри `,c.jsx(t.code,{children:`@dxtmisha/scripts`}),` и не экспортируется пакетом, поэтому импортировать его оттуда нельзя.`]}),`
`]}),`
`,c.jsx(t.p,{children:`Абстрактный базовый класс, предназначенный для обеспечения общей механики различных интеграций с ИИ. Он управляет накоплением промптов, выбором моделей и предоставляет унифицированный рабочий процесс для получения ответов от различных провайдеров ИИ.`}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Накопление промптов`}),` — механизмы для сбора и компоновки контекста запроса перед его отправкой в модель.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление моделями`}),` — простое переключение между различными моделями ИИ в рамках одного экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Унифицированный процесс`}),` — стандартизированный метод `,c.jsx(t.code,{children:`generate`}),`, который нормализует процесс получения ответа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Поддержка изображений и контента`}),` — встроенные методы для накопления изображений и дополнительного текстового содержимого для мультимодальных моделей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Chainable API`}),` — большинство методов настройки поддерживают цепочку вызовов (чейнинг) для удобства разработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Точки расширения`}),` — четкие хуки реализации (`,c.jsx(t.code,{children:`init`}),`, `,c.jsx(t.code,{children:`response`}),`, `,c.jsx(t.code,{children:`toImages`}),`, `,c.jsx(t.code,{children:`toContents`}),`) для конкретных сервисов ИИ (например, OpenAI, Anthropic).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[`Поскольку `,c.jsx(t.code,{children:`AiAbstract`}),` является абстрактным классом, его нельзя инициализировать напрямую. Вы должны использовать конкретную реализацию (например, `,c.jsx(t.code,{children:`AiOpenAI`}),` или `,c.jsx(t.code,{children:`AiAnthropic`}),`).`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`key: string`}),` — API-ключ для сервиса ИИ.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`model: string`}),` — начальный идентификатор модели (например, 'gpt-4o').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`config: Record<string, any>`}),` — объект дополнительной конфигурации (по умолчанию `,c.jsx(t.code,{children:`{}`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Пример использования конкретной реализации
const ai = new AiOpenAI(process.env.OPENAI_API_KEY, 'gpt-4o')

// Добавление контекста
ai.addPrompt('Вы — полезный помощник.')
  .addContent('Объясните квантовую физику простыми словами.')

// Генерация ответа
const response = await ai.generate('Сделайте акцент на корпускулярно-волновом дуализме.')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`информационные`,children:`Информационные`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getImages(): AiImageList`}),` — Возвращает список накопленных изображений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getContents(): string[]`}),` — Возвращает список накопленного дополнительного содержимого.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`настройка-сеттеры`,children:`Настройка (Сеттеры)`}),`
`,c.jsx(t.p,{children:`Методы этой группы поддерживают цепочку вызовов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setKey(key: string): this`}),` — Устанавливает или переключает API-ключ. Переинициализирует клиент, если он уже активен.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setModel(model: string): this`}),` — Переключает текущую модель для генерации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setConfig(config: Record<string, any>): this`}),` — Устанавливает или обновляет объект конфигурации.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addPrompt(prompt: string): void`}),` — Добавляет новую строку в постоянный буфер промпта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addImage(image: AiImageItem): this`}),` — Добавляет изображение в список накопления.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addContent(content: string): this`}),` — Добавляет текстовый контент в список накопления.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`generate(contents: string): Promise<string>`}),` — Основной метод для запуска генерации ИИ. Объединяет накопленный промпт с переданной строкой и вызывает конкретную реализацию.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetImages(): this`}),` — Очищает список накопленных изображений.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetContents(): this`}),` — Очищает список накопленного содержимого.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`resetPrompt(): void`}),` — Полностью очищает постоянный префикс промпта.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`абстрактные-методы-для-реализации`,children:`Абстрактные методы (Для реализации)`}),`
`,c.jsxs(t.p,{children:[`При наследовании от `,c.jsx(t.code,{children:`AiAbstract`}),` необходимо реализовать следующие защищенные методы:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`init(): void`}),` — Обработка инициализации клиента, аутентификации и настройки транспорта.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toImages(): void`}),` — Логика преобразования накопленных изображений в формат, специфичный для провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`toContents(): void`}),` — Логика преобразования накопленного содержимого в формат, специфичный для провайдера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`response(model: string, contents: string): Promise<string>`}),` — Основная логика вызова конкретной модели ИИ и возврата результата в виде строки.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`aiimagelist`,children:`AiImageList`}),`
`,c.jsxs(t.p,{children:[`Массив объектов `,c.jsx(t.code,{children:`AiImageItem`}),`.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageList = AiImageItem[]
`})}),`
`,c.jsx(t.h3,{id:`aiimageitem`,children:`AiImageItem`}),`
`,c.jsx(t.p,{children:`Представляет изображение в формате base64.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`mime: string`}),` — MIME-тип изображения (например, 'image/png').`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`base64: string`}),` — данные изображения в кодировке base64.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type AiImageItem = {
  mime: string
  base64: string
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};