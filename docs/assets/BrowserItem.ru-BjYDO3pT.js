import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,hr:`hr`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/Classes/BrowserItem - Менеджер безголового браузера`}),`
`,c.jsx(n.h1,{id:`класс-browseritem`,children:`Класс BrowserItem`}),`
`,c.jsxs(n.p,{children:[`Класс `,c.jsx(n.code,{children:`BrowserItem`}),` представляет собой высокоуровневую обертку над `,c.jsx(n.strong,{children:`Puppeteer`}),`, предназначенную для управления экземплярами браузера Chromium, настройки области просмотра (viewport), выполнения скриптов в контексте браузера и создания скриншотов всей страницы либо ее постраничной нарезки.`]}),`
`,c.jsx(n.h2,{id:`ключевые-особенности`,children:`Ключевые особенности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический жизненный цикл`}),` — ленивая инициализация и автоматическое управление жизненным циклом безголового браузера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Динамическая настройка Viewport`}),` — конфигурирование размеров экрана, масштаба и обработка ошибок консоли при запуске.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гибкие конвейеры захвата`}),` — поддержка скриншотов всей страницы целиком или постраничной нарезки в несколько последовательных файлов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Извлечение стилей и DOM`}),` — встроенные методы для получения исходного HTML-кода, активных таблиц стилей CSS или метрик страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасное выполнение скриптов`}),` — выполнение пользовательских callback-функций непосредственно в активном контексте окна браузера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`инициализация`,children:`Инициализация`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`BrowserItem`}),` инициализируется целевым URL-адресом и необязательным объектом параметров конфигурации скриншота.`]}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры конструктора:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`url: string`}),` — URL-адрес веб-страницы для загрузки и захвата.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`options: ScreenshotOptions`}),` — (Опционально) Параметры viewport, формата, качества изображения и таймаута.`]}),`
`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { BrowserItem } from '@dxtmisha/scripts'

const browserItem = new BrowserItem('http://localhost:5173', {
  width: 1280,
  height: 800,
  format: 'png',
  fullPage: true
})
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`геттеры`,children:`Геттеры`}),`
`,c.jsx(n.h3,{id:`геттеры-конфигурации`,children:`Геттеры конфигурации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args: string[]`}),` — Аргументы запуска Puppeteer.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Условие завершения загрузки страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout: number`}),` — Максимальный таймаут загрузки в миллисекундах.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format: 'png' | 'jpeg' | 'webp'`}),` — Целевой формат изображения скриншота.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width: number`}),` — Ширина области просмотра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height: number`}),` — Высота области просмотра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality: number`}),` — Качество скриншота (0-100) для форматов JPEG/WebP.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage: boolean`}),` — Флаг захвата всей страницы целиком.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations: boolean`}),` — Флаг отключения CSS-анимаций и переходов на странице (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`extension: string`}),` — Вычисляемое расширение файла (например, `,c.jsx(n.code,{children:`".png"`}),`, `,c.jsx(n.code,{children:`".jpg"`}),`).`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`управление-жизненным-циклом`,children:`Управление жизненным циклом`}),`
`,c.jsx(n.h4,{id:`getbrowser`,children:c.jsx(n.code,{children:`getBrowser`})}),`
`,c.jsx(n.p,{children:`Выполняет ленивую инициализацию и возвращает экземпляр браузера Puppeteer.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<Browser>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const browser = await browserItem.getBrowser()
`})}),`
`,c.jsx(n.h4,{id:`getpage`,children:c.jsx(n.code,{children:`getPage`})}),`
`,c.jsx(n.p,{children:`Создает или возвращает экземпляр страницы браузера, настраивая размеры viewport и подключая стандартные слушатели логирования.`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<Page>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const page = await browserItem.getPage()
`})}),`
`,c.jsx(n.h4,{id:`getresponse`,children:c.jsx(n.code,{children:`getResponse`})}),`
`,c.jsxs(n.p,{children:[`Переходит по целевому URL-адресу с учетом заданных опций `,c.jsx(n.code,{children:`waitUntil`}),` и `,c.jsx(n.code,{children:`timeout`}),`.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<HTTPResponse | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const response = await browserItem.getResponse()
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`захват-и-действия`,children:`Захват и Действия`}),`
`,c.jsx(n.h4,{id:`screenshot`,children:c.jsx(n.code,{children:`screenshot`})}),`
`,c.jsx(n.p,{children:`Запускает процесс создания скриншота с сохранением в указанный путь. Автоматически выбирает режим захвата всей страницы или постраничной нарезки.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`outputPath: string`}),` — Путь к файлу для сохранения скриншотов.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<this>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`await browserItem.screenshot('./dist/screenshots/homepage')
`})}),`
`,c.jsx(n.h4,{id:`evaluate`,children:c.jsx(n.code,{children:`evaluate`})}),`
`,c.jsx(n.p,{children:`Выполняет пользовательскую функцию в контексте загруженной страницы.`}),`
`,c.jsx(n.p,{children:c.jsx(n.strong,{children:`Параметры:`})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`pageFunction: Func | string`}),` — Код или функция для выполнения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`...args: Params`}),` — Дополнительные аргументы, передаваемые в функцию.`]}),`
`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Возвращает:`}),` `,c.jsx(n.code,{children:`Promise<Awaited<ReturnType<Func>> | undefined>`})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const title = await browserItem.evaluate(() => document.title)
`})}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h3,{id:`утилиты`,children:`Утилиты`}),`
`,c.jsx(n.h3,{id:`извлечение-dom-данных`,children:`Извлечение DOM-данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getDom(): Promise<string>`}),` — Возвращает полный HTML-код документа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getBody(): Promise<string>`}),` — Возвращает внутреннее HTML-содержимое тега `,c.jsx(n.code,{children:`document.body`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getStyles(): Promise<string>`}),` — Извлекает и объединяет все активные CSS-правила.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getMetrics(): Promise<ScreenshotMetrics>`}),` — Возвращает прокручиваемые размеры страницы (ширину и высоту).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): Promise<this>`}),` — Сбрасывает состояние страницы, метрик и ответов.`]}),`
`]}),`
`,c.jsx(n.hr,{}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h3,{id:`screenshotoptions`,children:`ScreenshotOptions`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`args?: string[]`}),` — Пользовательские флаги Chromium.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`waitUntil?: PuppeteerLifeCycleEvent | PuppeteerLifeCycleEvent[]`}),` — Триггер-условие окончания загрузки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`timeout?: number`}),` — Максимальный лимит времени на загрузку.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`format?: 'png' | 'jpeg' | 'webp'`}),` — Формат изображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`width?: number`}),` — Начальная ширина области просмотра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`height?: number`}),` — Начальная высота области просмотра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`quality?: number`}),` — Качество сжатия изображения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`fullPage?: boolean`}),` — Флаг захвата полной страницы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`disableAnimations?: boolean`}),` — Отключать CSS-анимации и переходы через `,c.jsx(n.code,{children:`evaluateOnNewDocument`}),` (по умолчанию `,c.jsx(n.code,{children:`true`}),`).`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};