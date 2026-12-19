import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/DesignScreenshot - Автоматическое создание скриншотов`}),`
`,c.jsx(n.h1,{id:`класс-designscreenshot`,children:`Класс DesignScreenshot`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`DesignScreenshot`}),` представляет собой специализированную утилиту разработчика, предназначенную для автоматического захвата скриншотов компонентов/страниц, HTML-кода и стилей путем запуска локального сервера разработки в фоновом режиме и сканирования его с помощью безголового браузера (headless browser).`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический запуск сервера`}),` — запускает дочерний процесс `,c.jsx(n.code,{children:`npm run dev`}),` в фоновом режиме и считывает поток его вывода.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоопределение порта`}),` — парсит текстовый поток вывода терминала для извлечения адреса локального сервера (`,c.jsx(n.code,{children:`http://localhost:...`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый конвейер захвата`}),` — использует `,c.jsx(n.code,{children:`BrowserItem`}),` для захвата скриншотов всей страницы, получения HTML-тела страницы и извлечения активных стилей CSS с последующим сохранением всех файлов в папку `,c.jsx(n.code,{children:`./ai-screenshot/`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Самозавершающийся цикл`}),` — автоматически завершает фоновый процесс дочернего сервера разработки сразу после успешного захвата данных, сохраняя системные ресурсы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`DesignScreenshot`}),` может быть инициализирован с необязательным префиксом имени выходного файла.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`file: string`}),` — (Опционально) Префикс пути к выходному файлу (по умолчанию: `,c.jsx(n.code,{children:`'./ai-screenshot/screenshot'`}),`).`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { DesignScreenshot } from '@dxtmisha/scripts'

const capturer = new DesignScreenshot('./ai-screenshot/mockup-preview')
`})}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление`,children:`Управление`}),`
`,c.jsx(n.h4,{id:`make`,children:c.jsx(n.code,{children:`make`})}),`
`,c.jsx(n.p,{children:`Запускает процесс создания скриншотов: создает структуру выходных каталогов, запускает сервер разработки и вешает слушатели вывода для триггера захвата.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<void>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await capturer.make()
`})}),`
`,c.jsx(n.h4,{id:`makeurl`,children:c.jsx(n.code,{children:`makeUrl`})}),`
`,c.jsx(n.p,{children:`Извлекает адрес локального сервера из консольного вывода команды.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`data: string`}),` — Кусок stdout-потока терминала.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`this`})]}),`
`,c.jsx(n.h3,{id:`защищенные-методы-и-свойства`,children:`Защищенные методы и свойства`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`isReading: boolean`}),` — Флаг-предохранитель для предотвращения нескольких параллельных вызовов захвата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url?: string`}),` — Обнаруженный адрес локального сервера разработки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`listener(): Promise<boolean>`}),` — Триггер безголового браузера, который захватывает скриншоты, HTML-тело и стили.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`makeServer(): this`}),` — Запускает фоновый дочерний процесс `,c.jsx(n.code,{children:`npm run dev`}),`.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};