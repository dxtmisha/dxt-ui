import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/1. UI/# О библиотеке`}),`
`,c.jsx(n.h1,{id:`о-библиотеке`,children:`О библиотеке`}),`
`,c.jsxs(n.p,{children:[`Пакет `,c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/constructor`})}),` — это ядро и технологический двигатель дизайн-системы, предоставляющий более 110 готовых конструкторов компонентов для Vue 3 и TypeScript.`]}),`
`,c.jsxs(n.p,{children:[`Библиотека построена по принципу `,c.jsx(n.strong,{children:`Headless UI`}),`: вся бизнес-логика, управление реактивными состояниями, обработка событий, доступность (WAI-ARIA) и клавиатурная навигация инкапсулированы внутри независимых классов конструктора и полностью отделены от визуального оформления.`]}),`
`,c.jsx(n.h2,{id:`архитектура-взаимодействия-с-дизайн-системами`,children:`Архитектура взаимодействия с дизайн-системами`}),`
`,c.jsxs(n.p,{children:[`Пакет `,c.jsx(n.code,{children:`@dxtmisha/constructor`}),` служит фундаментом для создания конечных библиотек компонентов (таких как `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`┌─────────────────────────────────────────────────────────────────────────┐
│                 1. Ядро логики (@dxtmisha/constructor)                  │
│  • 110+ абстрактных классов (Button, Modal, Input, Table, Select...)    │
│  • WAI-ARIA доступность, навигация с клавиатуры и Focus Trap            │
│  • Реактивные состояния (:focus, :active, :hover, loading, disabled)   │
│  • Управление вводом данных, валидацией и масками                       │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│                   2. Инструменты сборки (@dxtmisha/scripts)             │
│  • Генератор dxt-ui: связывает конструктор с дизайн-токенами            │
│  • Автоматическое формирование props.ts, styleToken.scss и экспортов    │
└────────────────────────────────────┬────────────────────────────────────┘
                                     │
                                     ▼
┌─────────────────────────────────────────────────────────────────────────┐
│               3. Дизайн-система (на примере @dxtmisha/d1)               │
│  • Настройка дизайн-токенов в src/media/ (цвета, шрифты, отступы)       │
│  • Компоненты D1*.vue: используют конструкторы и BEM-классы             │
│  • SCSS-стили: стилизация через миксины пакета @dxtmisha/styles         │
└─────────────────────────────────────────────────────────────────────────┘
`})}),`
`,c.jsx(n.h2,{id:`преимущества-использования-конструктора`,children:`Преимущества использования конструктора`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Мульти-дизайн и масштабируемость`}),`: на едином ядре Конструктора можно параллельно развивать множество разных UI-китов (например, `,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, корпоративную тему, мобильный дизайн). Создание нового дизайна не требует повторного написания логики 110+ компонентов — достаточно настроить дизайн-токены и шаблоны.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Централизованные исправления (Single Point of Fix)`}),`: любые исправления багов (краевые случаи захвата фокуса, специфика браузеров на iOS/Android, тонкости навигации с клавиатуры или масок) вносятся один раз в ядро. Все подключенные дизайн-системы получают обновления автоматически.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасная эволюция без регрессий (Zero Regression)`}),`: добавление новых возможностей в Конструктор расширяет функционал всех UI-китов без риска сломать их верстку, а редизайн стилей и смена токенов не могут нарушить сложную логику поведения (a11y, оверлеи, валидацию).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Гарантированная доступность (a11y)`}),`: каждый конструктор полностью соответствует спецификации WAI-ARIA "из коробки".`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Снижение затрат на поддержку (TCO)`}),`: бизнес-логика тестируется один раз на уровне Конструктора. Тестирование конкретных дизайн-систем фокусируется только на токенах и верстке.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистота кода и скорость разработки`}),`: разработчик освобожден от написания бойлерплейта и сложных обработчиков — новый компонент создается за считанные минуты подключением готового класса конструктора.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`функциональные-возможности-dxtmishaconstructor`,children:`Функциональные возможности @dxtmisha/constructor`}),`
`,c.jsx(n.p,{children:`Конструктор закрывает все ключевые задачи современной фронтенд-разработки:`}),`
`,c.jsx(n.h3,{id:`1-формы-и-ввод-данных`,children:`1. Формы и ввод данных`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Текстовые поля и маски`}),`: `,c.jsx(n.code,{children:`Input`}),`, `,c.jsx(n.code,{children:`InputPhone`}),` (с международными кодами стран и автоформатированием), `,c.jsx(n.code,{children:`InputCode`}),` (для SMS/2FA), `,c.jsx(n.code,{children:`InputImage`}),` и `,c.jsx(n.code,{children:`ImageCrop`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Элементы выбора`}),`: `,c.jsx(n.code,{children:`Checkbox`}),`, `,c.jsx(n.code,{children:`Radio`}),`, `,c.jsx(n.code,{children:`Switch`}),`, `,c.jsx(n.code,{children:`SegmentControl`}),`, `,c.jsx(n.code,{children:`Chip`}),`, `,c.jsx(n.code,{children:`ChipGroup`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Селекты и выпадающие списки`}),`: `,c.jsx(n.code,{children:`Select`}),`, `,c.jsx(n.code,{children:`SelectValue`}),`, `,c.jsx(n.code,{children:`SelectableArea`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Служебные элементы форм`}),`: автоматические счетчики символов (`,c.jsx(n.code,{children:`FieldCounter`}),`), сообщения валидации и подсказок (`,c.jsx(n.code,{children:`FieldMessage`}),`), адаптивные лейблы (`,c.jsx(n.code,{children:`FieldLabel`}),`).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`2-оверлеи-диалоги-и-всплывающие-окна`,children:`2. Оверлеи, диалоги и всплывающие окна`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Модальные интерфейсы`}),`: `,c.jsx(n.code,{children:`Modal`}),`, `,c.jsx(n.code,{children:`Dialog`}),`, `,c.jsx(n.code,{children:`Window`}),`, `,c.jsx(n.code,{children:`ActionSheet`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Всплывающие элементы`}),`: `,c.jsx(n.code,{children:`Tooltip`}),`, `,c.jsx(n.code,{children:`Menu`}),`, `,c.jsx(n.code,{children:`MenuButton`}),`, `,c.jsx(n.code,{children:`MenuCountry`}),`, `,c.jsx(n.code,{children:`MenuLanguage`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Уведомления`}),`: `,c.jsx(n.code,{children:`Snackbar`}),`, `,c.jsx(n.code,{children:`SnackbarItem`}),` с очередями показа.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Встроенная механика оверлеев`}),`: автоматический захват фокуса (Focus Trap), блокировка скролла страницы при открытии, закрытие по `,c.jsx(n.code,{children:`Escape`}),` и клику вне области (Click Outside), позиционирование относительно якорных элементов (Anchor).`]}),`
`]}),`
`,c.jsx(n.h3,{id:`3-навигация-и-списки`,children:`3. Навигация и списки`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Навигационные структуры`}),`: `,c.jsx(n.code,{children:`NavigationRail`}),`, `,c.jsx(n.code,{children:`Tabs`}),`, `,c.jsx(n.code,{children:`TabsNavigation`}),`, `,c.jsx(n.code,{children:`Breadcrumbs`}),`, `,c.jsx(n.code,{children:`Pagination`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Списки и аккордеоны`}),`: `,c.jsx(n.code,{children:`Accordion`}),`, `,c.jsx(n.code,{children:`List`}),`, `,c.jsx(n.code,{children:`ListMenu`}),`, `,c.jsx(n.code,{children:`ListGroup`}),`, `,c.jsx(n.code,{children:`ListItem`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`4-отображение-данных-и-контент`,children:`4. Отображение данных и контент`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Таблицы`}),`: `,c.jsx(n.code,{children:`Table`}),`, `,c.jsx(n.code,{children:`TableFlex`}),`, `,c.jsx(n.code,{children:`TableHeaderItem`}),`, `,c.jsx(n.code,{children:`TableRecord`}),` (поддержка сортировки, выбора строк и адаптивных колонок).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Индикаторы и скелетоны`}),`: `,c.jsx(n.code,{children:`Skeleton`}),`, `,c.jsx(n.code,{children:`Progress`}),`, `,c.jsx(n.code,{children:`ProgressBar`}),`, `,c.jsx(n.code,{children:`Badge`}),`, `,c.jsx(n.code,{children:`Avatar`}),`, `,c.jsx(n.code,{children:`Bullet`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Форматирование`}),`: `,c.jsx(n.code,{children:`FormattedNumber`}),`, `,c.jsx(n.code,{children:`FormattedUnit`}),`.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`5-анимации-скролл-и-интерактивность`,children:`5. Анимации, скролл и интерактивность`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Скролл и фиксация`}),`: `,c.jsx(n.code,{children:`Headroom`}),`, `,c.jsx(n.code,{children:`ScrollSticky`}),`, `,c.jsx(n.code,{children:`HorizontalScroll`}),`, `,c.jsx(n.code,{children:`Scrollbar`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Анимации движения`}),`: `,c.jsx(n.code,{children:`MotionAxis`}),`, `,c.jsx(n.code,{children:`MotionFlip`}),`, `,c.jsx(n.code,{children:`MotionTransform`}),`, `,c.jsx(n.code,{children:`MotionSticky`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интерактивные эффекты`}),`: `,c.jsx(n.code,{children:`Ripple`}),`, `,c.jsx(n.code,{children:`DraggableWrapper`}),`, `,c.jsx(n.code,{children:`Dropzone`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`поддерживающие-пакеты-экосистемы`,children:`Поддерживающие пакеты экосистемы`}),`
`,c.jsx(n.p,{children:`Для полноценной работы конструктора в экосистеме предусмотрены специализированные пакеты:`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/styles`})}),` — SCSS-фреймворк с системой токенов, двухуровневой прозрачностью, адаптивными миксинами и динамическими палитрами (`,c.jsx(n.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(n.code,{children:`paletteColor`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/functional`})}),` — утилиты для Vue 3 Composition API, SSR-изоляция (`,c.jsx(n.code,{children:`ServerStorage`}),`), интернационализация (i18n) и централизованный менеджер иконок (`,c.jsx(n.code,{children:`Icons`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:c.jsx(n.code,{children:`@dxtmisha/scripts`})}),` — CLI-утилиты для скаффолдинга компонентов (`,c.jsx(n.code,{children:`dxt-ui`}),`), сборки библиотек (`,c.jsx(n.code,{children:`dxt-library`}),`) и формирования документации.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`репозиторий-проекта`,children:`Репозиторий проекта`}),`
`,c.jsx(n.p,{children:c.jsx(n.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};