import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-screenshot - Автоматический снимок экрана dev-сервера`}),`
`,c.jsx(t.h1,{id:`dxt-screenshot`,children:`dxt-screenshot`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-screenshot`}),` автоматизирует визуальное сохранение макетов интерфейса. Она запускает локальный сервер разработки проекта, открывает headless-браузер, делает снимок экрана страницы в высоком разрешении и извлекает её статический HTML и CSS.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматический жизненный цикл сервера`}),`: Самостоятельно запускает dev-сервер (`,c.jsx(t.code,{children:`npm run dev`}),`) в фоновом процессе и корректно останавливает его после захвата экрана.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Снимок в headless-браузере`}),`: Использует Puppeteer через обёртку `,c.jsx(t.code,{children:`BrowserItem`}),` для рендеринга страниц с большой высотой (по умолчанию 12000px) и сохранения снимка в формате `,c.jsx(t.code,{children:`.webp`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экспорт ассетов`}),`: Сохраняет HTML-структуру в файл `,c.jsx(t.code,{children:`screenshot-code.html`}),` и сгенерированный CSS в `,c.jsx(t.code,{children:`screenshot-styles.css`}),` для анализа стилей.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Запуск dev-сервера`}),`: Скрипт запускает процесс `,c.jsx(t.code,{children:`npm run dev`}),` в фоне.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Получение URL`}),`: Сканирует вывод терминала для определения локального адреса хоста (например, `,c.jsx(t.code,{children:`http://localhost:5173`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Захват страницы`}),`: После обнаружения адреса запускает Puppeteer и переходит по полученному URL.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение результатов`}),`:`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Делает скриншот всей страницы и сохраняет изображение.`}),`
`,c.jsxs(t.li,{children:[`Сохраняет тело DOM в `,c.jsx(t.code,{children:`[path]-code.html`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Сохраняет таблицы стилей в `,c.jsx(t.code,{children:`[path]-styles.css`}),`.`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Остановка`}),`: Принудительно завершает фоновый процесс dev-сервера.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsxs(t.p,{children:[`Запустите инструмент создания скриншота через `,c.jsx(t.code,{children:`npx`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-screenshot
`})}),`
`,c.jsxs(t.p,{children:[`Результаты захвата будут сохранены в папке `,c.jsx(t.code,{children:`./ai-screenshot/`}),`.`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};