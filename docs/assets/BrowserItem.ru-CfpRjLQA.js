import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/Classes/BrowserItem - Менеджер безголового браузера`}),`
`,c.jsx(t.h1,{id:`класс-browseritem`,children:`Класс BrowserItem`}),`
`,c.jsxs(t.p,{children:[`Класс `,c.jsx(t.code,{children:`BrowserItem`}),` представляет собой высокоуровневую обертку над `,c.jsx(t.strong,{children:`Puppeteer`}),`, предназначенную для управления экземплярами браузера Chromium, настройки области просмотра (viewport), выполнения скриптов в контексте браузера и создания скриншотов всей страницы либо ее постраничной нарезки.`]}),`
`,c.jsx(t.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический жизненный цикл`}),` — ленивая инициализация и автоматическое управление жизненным циклом безголового браузера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Динамическая настройка Viewport`}),` — конфигурирование размеров экрана, масштаба и обработка ошибок консоли при запуске.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гибкие конвейеры захвата`}),` — поддержка скриншотов всей страницы целиком или постраничной нарезки в несколько последовательных файлов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Извлечение стилей и DOM`}),` — встроенные методы для получения исходного HTML-кода, активных таблиц стилей CSS или метрик страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасное выполнение скриптов`}),` — выполнение пользовательских callback-функций непосредственно в активном контексте окна браузера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`BrowserItem`}),` инициализируется целевым URL-адресом и необязательным объектом параметров конфигурации скриншота.`]}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`url: string`}),` — URL-адрес веб-страницы для загрузки и захвата.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`options: ScreenshotOptions`}),` — (Опционально) Параметры viewport, формата, качества изображения и таймаута.`]}),`
`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsx(t.h3,{id:`геттеры-конфигурации`,children:`Геттеры конфигурации`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args: string[]`}),` — Аргументы запуска Puppeteer.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Условие завершения загрузки страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout: number`}),` — Максимальный таймаут загрузки в миллисекундах.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Целевой формат изображения скриншота.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width: number`}),` — Ширина области просмотра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height: number`}),` — Высота области просмотра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality: number`}),` — Качество скриншота (0-100) для форматов JPEG/WebP.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage: boolean`}),` — Флаг захвата всей страницы целиком.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations: boolean`}),` — Флаг отключения CSS-анимаций и переходов на странице (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`extension: string`}),` — Вычисляемое расширение файла (например, `,c.jsx(t.code,{children:`".png"`}),`, `,c.jsx(t.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`управление-жизненным-циклом`,children:`Управление жизненным циклом`}),`
`,c.jsx(t.h4,{id:`getbrowser`,children:c.jsx(t.code,{children:`getBrowser`})}),`
`,c.jsx(t.p,{children:`Выполняет ленивую инициализацию и возвращает экземпляр браузера Puppeteer.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(t.h4,{id:`getpage`,children:c.jsx(t.code,{children:`getPage`})}),`
`,c.jsx(t.p,{children:`Создает или возвращает экземпляр страницы браузера, настраивая размеры viewport и подключая стандартные слушатели логирования.`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<Page>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(t.h4,{id:`getresponse`,children:c.jsx(t.code,{children:`getResponse`})}),`
`,c.jsxs(t.p,{children:[`Переходит по целевому URL-адресу с учетом заданных опций `,c.jsx(t.code,{children:`waitUntil`}),` и `,c.jsx(t.code,{children:`timeout`}),`.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`захват-и-действия`,children:`Захват и Действия`}),`
`,c.jsx(t.h4,{id:`screenshot`,children:c.jsx(t.code,{children:`screenshot`})}),`
`,c.jsx(t.p,{children:`Запускает процесс создания скриншота с сохранением в указанный путь. Автоматически выбирает режим захвата всей страницы или постраничной нарезки.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`outputPath: string`}),` — Путь к файлу для сохранения скриншотов.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<this>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(t.h4,{id:`evaluate`,children:c.jsx(t.code,{children:`evaluate`})}),`
`,c.jsx(t.p,{children:`Выполняет пользовательскую функцию в контексте загруженной страницы.`}),`
`,c.jsx(t.p,{children:c.jsx(t.strong,{children:`Параметры:`})}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`pageFunction: Func | string`}),` — Код или функция для выполнения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`...args: Params`}),` — Дополнительные аргументы, передаваемые в функцию.`]}),`
`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Возвращает:`}),` `,c.jsx(t.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h3,{id:`утилиты`,children:`Утилиты`}),`
`,c.jsx(t.h3,{id:`извлечение-dom-данных`,children:`Извлечение DOM-данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getDom(): Promise<string>`}),` — Возвращает полный HTML-код документа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getBody(): Promise<string>`}),` — Возвращает внутреннее HTML-содержимое тега `,c.jsx(t.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getStyles(): Promise<string>`}),` — Извлекает и объединяет все активные CSS-правила.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Возвращает прокручиваемые размеры страницы (ширину и высоту).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): Promise<this>`}),` — Сбрасывает состояние страницы, метрик и ответов.`]}),`
`]}),`
`,c.jsx(t.hr,{}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`args?: string[]`}),` — Пользовательские флаги Chromium.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Триггер-условие окончания загрузки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`timeout?: number`}),` — Максимальный лимит времени на загрузку.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Формат изображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`width?: number`}),` — Начальная ширина области просмотра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`height?: number`}),` — Начальная высота области просмотра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`quality?: number`}),` — Качество сжатия изображения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`fullPage?: boolean`}),` — Флаг захвата полной страницы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`disableAnimations?: boolean`}),` — Отключать CSS-анимации и переходы через `,c.jsx(t.code,{children:`evaluateOnNewDocument`}),` (по умолчанию `,c.jsx(t.code,{children:`true`}),`).`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};