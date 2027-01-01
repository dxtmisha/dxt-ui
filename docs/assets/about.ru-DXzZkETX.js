import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`экосистема-ui-figma`,children:`Экосистема UI Figma`}),`
`,c.jsxs(t.p,{children:[`Система `,c.jsx(t.code,{children:`UI Figma`}),` представляет собой комплексную инфраструктуру для разработки плагинов Figma. Она разработана для устранения барьера между «стороной кода» (backend плагина) и «стороной UI» (frontend), обеспечивая бесшовное взаимодействие, реактивное управление данными и полную типизацию.`]}),`
`,c.jsx(t.p,{children:`В основе системы лежит трехуровневая архитектура, где каждый уровень отвечает за свою часть жизненного цикла плагина.`}),`
`,c.jsx(t.h2,{id:`три-уровня-взаимодействия`,children:`Три уровня взаимодействия`}),`
`,c.jsx(t.h3,{id:`1-основа-связи-dxtmishafigma`,children:`1. Основа связи (@dxtmisha/figma)`}),`
`,c.jsx(t.p,{children:`Фундаментальный пакет, определяющий протоколы взаимодействия. Содержит:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsx(t.li,{children:`Константы типов сообщений.`}),`
`,c.jsx(t.li,{children:`Общие типы данных и интерфейсы.`}),`
`,c.jsx(t.li,{children:`Абстрактные классы мессенджеров для стандартизации обмена данными.`}),`
`,c.jsx(t.li,{children:`Утилиты для маршрутизации сообщений между UI и песочницей Figma.`}),`
`]}),`
`,c.jsx(t.h3,{id:`2-логика-плагина-dxtmishafigma-code`,children:`2. Логика плагина (@dxtmisha/figma-code)`}),`
`,c.jsx(t.p,{children:`Пакет, работающий в среде выполнения Figma (Sandbox). Это «мозг» плагина, имеющий прямой доступ к Figma API:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анализ элементов`}),`: Классы `,c.jsx(t.code,{children:`FigmaItem`}),` и `,c.jsx(t.code,{children:`FigmaFrame`}),` для глубокого исследования структуры документа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Хранение данных`}),`: `,c.jsx(t.code,{children:`FigmaStorage`}),` для работы с PluginData (хранение данных в самом файле документа).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экспорт`}),`: Инструменты для автоматизированного создания скриншотов и экспорта ресурсов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Синхронизация`}),`: Классы `,c.jsx(t.code,{children:`FigmaTopLevelFrames`}),` и `,c.jsx(t.code,{children:`FigmaFramesSelected`}),` для передачи актуального состояния документа в UI.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-реактивный-интерфейс-dxtmishafigma-ref`,children:`3. Реактивный интерфейс (@dxtmisha/figma-ref)`}),`
`,c.jsx(t.p,{children:`Пакет для разработки пользовательского интерфейса на Vue 3. Он превращает асинхронные ответы от плагина в удобные реактивные ссылки (composables):`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Реактивные хранилища`}),`: `,c.jsx(t.code,{children:`useFigmaStorage`}),` и `,c.jsx(t.code,{children:`useFigmaClientStorage`}),` (`,c.jsx(t.code,{children:`@dxtmisha/figma-ref`}),`) для мгновенной связи данных UI с хранилищем Figma.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Наблюдатели`}),`: `,c.jsx(t.code,{children:`useFigmaUiFrames`}),` для автоматического обновления списка доступных фреймов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Управление выбором`}),`: `,c.jsx(t.code,{children:`useFigmaUiSelected`}),` для связи выделенных элементов в UI со списком выбора в плагине.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`возможности-системы`,children:`Возможности системы`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Бесшовное взаимодействие`}),`
Разработчику больше не нужно вручную прописывать `,c.jsx(t.code,{children:`postMessage`}),` и слушатели событий. Система берет на себя маршрутизацию и проверку типов.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Реактивность «из коробки»`}),`
Использование Vue Composition API позволяет строить интерфейс плагина так же просто, как обычное веб-приложение, при этом данные будут автоматически сохраняться в документе Figma.`]}),`
`,c.jsxs(t.p,{children:[c.jsx(t.strong,{children:`Типобезопасность`}),`
Все сообщения и структуры данных строго типизированы, что исключает ошибки при передаче данных между изолированными средами (UI и Sandbox).`]}),`
`,c.jsx(t.h2,{id:`преимущества-использования`,children:`Преимущества использования`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Ускорение разработки`}),`: Готовая база для типичных задач (выделение, чтение настроек, скриншоты).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистая архитектура`}),`: Четкое разделение ответственности между бизнес-логикой плагина и его интерфейсом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Масштабируемость`}),`: Легкое добавление новых функций за счет модульной структуры и использования паттерна Messenger.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`git`,children:`Git`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};