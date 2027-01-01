import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i,r as n,t}from"./jsx-runtime-wrd1nktq.js";import{f as r,s}from"./blocks-umuVUz35.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,strong:`strong`,ul:`ul`,...i(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/3. Figma/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`экосистема-ui-figma`,children:`Экосистема UI Figma`}),`
`,c.jsxs(n.p,{children:[`Система `,c.jsx(n.code,{children:`UI Figma`}),` представляет собой комплексную инфраструктуру для разработки плагинов Figma. Она разработана для устранения барьера между «стороной кода» (backend плагина) и «стороной UI» (frontend), обеспечивая бесшовное взаимодействие, реактивное управление данными и полную типизацию.`]}),`
`,c.jsx(n.p,{children:`В основе системы лежит трехуровневая архитектура, где каждый уровень отвечает за свою часть жизненного цикла плагина.`}),`
`,c.jsx(n.h2,{id:`три-уровня-взаимодействия`,children:`Три уровня взаимодействия`}),`
`,c.jsx(n.h3,{id:`1-основа-связи-dxtmishafigma`,children:`1. Основа связи (@dxtmisha/figma)`}),`
`,c.jsx(n.p,{children:`Фундаментальный пакет, определяющий протоколы взаимодействия. Содержит:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Константы типов сообщений.`}),`
`,c.jsx(n.li,{children:`Общие типы данных и интерфейсы.`}),`
`,c.jsx(n.li,{children:`Абстрактные классы мессенджеров для стандартизации обмена данными.`}),`
`,c.jsx(n.li,{children:`Утилиты для маршрутизации сообщений между UI и песочницей Figma.`}),`
`]}),`
`,c.jsx(n.h3,{id:`2-логика-плагина-dxtmishafigma-code`,children:`2. Логика плагина (@dxtmisha/figma-code)`}),`
`,c.jsx(n.p,{children:`Пакет, работающий в среде выполнения Figma (Sandbox). Это «мозг» плагина, имеющий прямой доступ к Figma API:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анализ элементов`}),`: Классы `,c.jsx(n.code,{children:`FigmaItem`}),` и `,c.jsx(n.code,{children:`FigmaFrame`}),` для глубокого исследования структуры документа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Хранение данных`}),`: `,c.jsx(n.code,{children:`FigmaStorage`}),` для работы с PluginData (хранение данных в самом файле документа).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экспорт`}),`: Инструменты для автоматизированного создания скриншотов и экспорта ресурсов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация`}),`: Классы `,c.jsx(n.code,{children:`FigmaTopLevelFrames`}),` и `,c.jsx(n.code,{children:`FigmaFramesSelected`}),` для передачи актуального состояния документа в UI.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-реактивный-интерфейс-dxtmishafigma-ref`,children:`3. Реактивный интерфейс (@dxtmisha/figma-ref)`}),`
`,c.jsx(n.p,{children:`Пакет для разработки пользовательского интерфейса на Vue 3. Он превращает асинхронные ответы от плагина в удобные реактивные ссылки (composables):`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Реактивные хранилища`}),`: `,c.jsx(n.code,{children:`useFigmaStorage`}),` и `,c.jsx(n.code,{children:`useFigmaClientStorage`}),` (`,c.jsx(n.code,{children:`@dxtmisha/figma-ref`}),`) для мгновенной связи данных UI с хранилищем Figma.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Наблюдатели`}),`: `,c.jsx(n.code,{children:`useFigmaUiFrames`}),` для автоматического обновления списка доступных фреймов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Управление выбором`}),`: `,c.jsx(n.code,{children:`useFigmaUiSelected`}),` для связи выделенных элементов в UI со списком выбора в плагине.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`возможности-системы`,children:`Возможности системы`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Бесшовное взаимодействие`}),`
Разработчику больше не нужно вручную прописывать `,c.jsx(n.code,{children:`postMessage`}),` и слушатели событий. Система берет на себя маршрутизацию и проверку типов.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Реактивность «из коробки»`}),`
Использование Vue Composition API позволяет строить интерфейс плагина так же просто, как обычное веб-приложение, при этом данные будут автоматически сохраняться в документе Figma.`]}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`Типобезопасность`}),`
Все сообщения и структуры данных строго типизированы, что исключает ошибки при передаче данных между изолированными средами (UI и Sandbox).`]}),`
`,c.jsx(n.h2,{id:`преимущества-использования`,children:`Преимущества использования`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Ускорение разработки`}),`: Готовая база для типичных задач (выделение, чтение настроек, скриншоты).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистая архитектура`}),`: Четкое разделение ответственности между бизнес-логикой плагина и его интерфейсом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Масштабируемость`}),`: Легкое добавление новых функций за счет модульной структуры и использования паттерна Messenger.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`git`,children:`Git`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/figma`})})]})}function a(e={}){let{wrapper:n}={...i(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=t(),n(),r()})))()}l();export{a as default};