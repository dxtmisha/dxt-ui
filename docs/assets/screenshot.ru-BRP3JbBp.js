import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/2. AI/8. Визуальный контекст (Скриншоты)`}),`
`,c.jsx(n.h1,{id:`визуальный-контекст-ai-screenshot`,children:`Визуальный контекст (ai-screenshot)`}),`
`,c.jsxs(n.p,{children:[`Одной из самых мощных возможностей инфраструктуры AIDD в `,c.jsx(n.code,{children:`dxt-ui`}),` является передача искусственному интеллекту не только текстовых TypeScript-контрактов, но и `,c.jsx(n.strong,{children:`визуального контекста`}),` реального интерфейса. Это позволяет мультимодальным AI-моделям «видеть» внешний вид компонентов, проверять верстку, отступы и визуальные токены.`]}),`
`,c.jsxs(n.p,{children:[`За эту функциональность отвечает директория `,c.jsx(n.code,{children:`ai-screenshot/`}),`, артефакты которой генерируются утилитой `,c.jsx(n.code,{children:`dxt-screenshot`}),` (класс `,c.jsx(n.code,{children:`DesignScreenshot`}),`).`]}),`
`,c.jsx(n.h2,{id:`как-это-работает-под-капотом`,children:`Как это работает под капотом`}),`
`,c.jsx(n.p,{children:`Генератор визуального контекста работает полностью автономно по следующему алгоритму:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`1. Запуск сервера разработки:`}),` Скрипт программно запускает локальный сервер пакета (`,c.jsx(n.code,{children:`npm run dev`}),`) через дочерний процесс.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`2. Перехват локального URL:`}),` Скрипт в реальном времени анализирует вывод консоли (stdout) запущенного сервера и считывает адрес хоста (например, `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`3. Запуск Headless-браузера:`}),` После получения адреса поднимается headless-браузер (без графической оболочки) и выполняет навигацию на целевую страницу.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`4. Захват состояния интерфейса:`}),` Браузер выполняет полный снимок экрана страницы в высоком разрешении, сохраняя оптимизированные изображения в формате `,c.jsx(n.code,{children:`.webp`}),`, а также извлекает отрендеренное DOM-дерево и примененные CSS-стили.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`5. Завершение процесса:`}),` Скрипт корректно завершает работу dev-сервера и сохраняет все полученные файлы в папку `,c.jsx(n.code,{children:`ai-screenshot/`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`содержимое-директории-ai-screenshot`,children:`Содержимое директории ai-screenshot/`}),`
`,c.jsx(n.p,{children:`После генерации в корне пакета создается набор артефактов:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-*.webp`})}),` — серия графических снимков интерфейса в формате WebP с минимальным весом и высокой детализацией.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-code.html`})}),` — полный отрендеренный HTML (DOM-дерево) со всеми атрибутами и классами.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`screenshot-styles.css`})}),` — скомпилированные CSS-стили, реально примененные к элементам страницы.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`интеграция-в-системный-промпт-и-mcp`,children:`Интеграция в системный промпт и MCP`}),`
`,c.jsxs(n.p,{children:[`При запуске `,c.jsx(n.code,{children:`dxt-prompt`}),` пути ко всем файлам из папки `,c.jsx(n.code,{children:`ai-screenshot/`}),` автоматически встраиваются в реестр пакетов файла `,c.jsx(n.code,{children:`ai-prompt.md`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-markdown`,children:`## Component Visual References (Screenshots)
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-8_1.webp'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-code.html'
- 'node_modules/@dxtmisha/d1/ai-screenshot/screenshot-styles.css'
`})}),`
`,c.jsxs(n.p,{children:[`Кроме того, генератор ресурсов `,c.jsx(n.code,{children:`DesignTypesMcp`}),` преобразует скриншоты в мультимедийные ресурсы протокола MCP с MIME-типами `,c.jsx(n.code,{children:`image/webp`}),`, `,c.jsx(n.code,{children:`text/html`}),` и `,c.jsx(n.code,{children:`text/css`}),`, позволяя современным AI-агентам запрашивать визуальные данные напрямую через инструменты модели.`]}),`
`,c.jsx(n.h2,{id:`требования-к-проектированию-витрины-для-мультимодальных-ии`,children:`Требования к проектированию витрины для мультимодальных ИИ`}),`
`,c.jsx(n.p,{children:`Главная цель визуального контекста в AIDD — дать возможность мультимодальным моделям безошибочно сопоставлять дизайн-макеты (например, скриншоты из Figma) с готовыми компонентами библиотеки.`}),`
`,c.jsxs(n.p,{children:[`Когда разработчик просит ассистента собрать интерфейс по макету, чисто текстовая модель часто не может сопоставить картинку со структурой кода и начинает верстать собственные конструкции из сырых `,c.jsx(n.code,{children:`div`}),` и кастомных CSS-классов. Видя галерею скриншотов, ИИ моментально узнает элементы: `,c.jsxs(n.em,{children:[`«Этот блок в дизайне — это готовый `,c.jsx(n.code,{children:`<MyCustomCard variant="elevated">`}),`, а форма фильтра — `,c.jsx(n.code,{children:`<FilterPanel isCompact>`}),`»`]}),`.`]}),`
`,c.jsx(n.p,{children:`Для достижения максимальной точности демо-стенд (витрина компонентов) проектируется с соблюдением ключевых правил:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Явное отображение пропсов и вариантов:`}),`
Рядом с каждым отрендеренным компонентом на странице явно выводится его имя и примененный набор свойств (props / variants): например, `,c.jsx(n.code,{children:`Button [variant="primary", size="sm"]`}),` или `,c.jsx(n.code,{children:`Input [disabled=true, isError=true]`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Единый кадр для визуала и контракта:`}),`
Благодаря текстовым подписям ИИ на одном изображении видит и визуальный результат (отступы, тени, бордеры), и точную комбинацию пропсов, которая его сформировала.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Отказ от ручной верстки:`}),`
Распознав компонент по скриншоту, модель сразу использует готовый компонент библиотеки с валидными свойствами вместо написания шаблонного кода с нуля.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`запуск-генерации`,children:`Запуск генерации`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Через npm-скрипт в директории пакета:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npm run screenshot
`})}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Через npx CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};