import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/DesignScreenshot - Автоматическое создание скриншотов`}),`
`,c.jsx(t.h1,{id:`класс-designscreenshot`,children:`Класс DesignScreenshot`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`DesignScreenshot`}),` представляет собой специализированную утилиту разработчика, предназначенную для автоматического захвата скриншотов компонентов/страниц, HTML-кода и стилей путем запуска локального сервера разработки в фоновом режиме и сканирования его с помощью безголового браузера (headless browser).`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический запуск сервера`}),` — запускает дочерний процесс `,c.jsx(t.code,{children:`npm run dev`}),` в фоновом режиме и считывает поток его вывода.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоопределение порта`}),` — парсит текстовый поток вывода терминала для извлечения адреса локального сервера (`,c.jsx(t.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Единый конвейер захвата`}),` — использует `,c.jsx(t.code,{children:`BrowserItem`}),` для захвата скриншотов всей страницы, получения HTML-тела страницы и извлечения активных стилей CSS с последующим сохранением всех файлов в папку `,c.jsx(t.code,{children:`./ai-screenshot/`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Самозавершающийся цикл`}),` — автоматически завершает фоновый процесс дочернего сервера разработки сразу после успешного захвата данных, сохраняя системные ресурсы.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`DesignScreenshot`}),` может быть инициализирован с необязательным префиксом имени выходного файла.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`file: string`}),` — (Опционально) Префикс пути к выходному файлу (по умолчанию: `,c.jsx(t.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление`,children:`Управление`}),`
`,c.jsx(t.h4,{id:`make`,children:c.jsx(t.code,{children:`make`})}),`
`,c.jsx(t.p,{children:`Запускает процесс создания скриншотов: создает структуру выходных каталогов, запускает сервер разработки и вешает слушатели вывода для триггера захвата.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<void>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(t.h4,{id:`makeurl`,children:c.jsx(t.code,{children:`makeUrl`})}),`
`,c.jsx(t.p,{children:`Извлекает адрес локального сервера из консольного вывода команды.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`data: string`}),` — Кусок stdout-потока терминала.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`this`})]}),`
`,c.jsx(t.h3,{id:`защищенные-методы-и-свойства`,children:`Защищенные методы и свойства`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`isReading: boolean`}),` — Флаг-предохранитель для предотвращения нескольких параллельных вызовов захвата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url?: string`}),` — Обнаруженный адрес локального сервера разработки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`listener(): Promise<boolean>`}),` — Триггер безголового браузера, который захватывает скриншоты, HTML-тело и стили.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`makeServer(): this`}),` — Запускает фоновый дочерний процесс `,c.jsx(t.code,{children:`npm run dev`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`описания`,children:`Описания`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDescription(): DesignScreenshotDescription`}),` — Возвращает экземпляр `,c.jsx(t.code,{children:`DesignScreenshotDescription`}),` для ИИ-анализа метаданных.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};