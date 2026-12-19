import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-screenshot - Автоматический снимок экрана dev-сервера`}),`
`,c.jsx(n.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-screenshot`}),` автоматизирует визуальное сохранение макетов интерфейса. Она запускает локальный сервер разработки проекта, открывает headless-браузер, делает снимок экрана страницы в высоком разрешении и извлекает её статический HTML и CSS.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматический жизненный цикл сервера`}),`: Самостоятельно запускает dev-сервер (`,c.jsx(n.code,{children:`npm run dev`}),`) в фоновом процессе и корректно останавливает его после захвата экрана.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Снимок в headless-браузере`}),`: Использует Puppeteer через обёртку `,c.jsx(n.code,{children:`BrowserItem`}),` для рендеринга страниц с большой высотой (по умолчанию 12000px) и сохранения снимка в формате `,c.jsx(n.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экспорт ассетов`}),`: Сохраняет HTML-структуру в файл `,c.jsx(n.code,{children:`screenshot-code.html`}),` и сгенерированный CSS в `,c.jsx(n.code,{children:`screenshot-styles.css`}),` для анализа стилей.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Запуск dev-сервера`}),`: Скрипт запускает процесс `,c.jsx(n.code,{children:`npm run dev`}),` в фоне.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Получение URL`}),`: Сканирует вывод терминала для определения локального адреса хоста (например, `,c.jsx(n.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Захват страницы`}),`: После обнаружения адреса запускает Puppeteer и переходит по полученному URL.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение результатов`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Делает скриншот всей страницы и сохраняет изображение.`}),`
`,c.jsxs(n.li,{children:[`Сохраняет тело DOM в `,c.jsx(n.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Сохраняет таблицы стилей в `,c.jsx(n.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Остановка`}),`: Принудительно завершает фоновый процесс dev-сервера.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(n.p,{children:[`Запустите инструмент создания скриншота через `,c.jsx(n.code,{children:`npx`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(n.p,{children:[`Результаты захвата будут сохранены в папке `,c.jsx(n.code,{children:`./ai-screenshot/`}),`.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};