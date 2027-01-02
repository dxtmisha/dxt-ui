import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/# О библиотеке`}),`
`,c.jsx(t.h1,{id:`о-библиотеке`,children:`О библиотеке`}),`
`,c.jsxs(t.p,{children:[`Пакет `,c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/constructor`})}),` — это ядро и технологический двигатель дизайн-системы, предоставляющий более 110 готовых конструкторов компонентов для Vue 3 и TypeScript.`]}),`
`,c.jsxs(t.p,{children:[`Библиотека построена по принципу `,c.jsx(t.strong,{children:`Headless UI`}),`: вся бизнес-логика, управление реактивными состояниями, обработка событий, доступность (WAI-ARIA) и клавиатурная навигация инкапсулированы внутри независимых классов конструктора и полностью отделены от визуального оформления.`]}),`
`,c.jsx(t.h2,{id:`архитектура-взаимодействия-с-дизайн-системами`,children:`Архитектура взаимодействия с дизайн-системами`}),`
`,c.jsxs(t.p,{children:[`Пакет `,c.jsx(t.code,{children:`@dxtmisha/constructor`}),` служит фундаментом для создания конечных библиотек компонентов (таких как `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`┌─────────────────────────────────────────────────────────────────────────┐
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
`,c.jsx(t.h2,{id:`преимущества-использования-конструктора`,children:`Преимущества использования конструктора`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Мульти-дизайн и масштабируемость`}),`: на едином ядре Конструктора можно параллельно развивать множество разных UI-китов (например, `,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, корпоративную тему, мобильный дизайн). Создание нового дизайна не требует повторного написания логики 110+ компонентов — достаточно настроить дизайн-токены и шаблоны.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Централизованные исправления (Single Point of Fix)`}),`: любые исправления багов (краевые случаи захвата фокуса, специфика браузеров на iOS/Android, тонкости навигации с клавиатуры или масок) вносятся один раз в ядро. Все подключенные дизайн-системы получают обновления автоматически.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Безопасная эволюция без регрессий (Zero Regression)`}),`: добавление новых возможностей в Конструктор расширяет функционал всех UI-китов без риска сломать их верстку, а редизайн стилей и смена токенов не могут нарушить сложную логику поведения (a11y, оверлеи, валидацию).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Гарантированная доступность (a11y)`}),`: каждый конструктор полностью соответствует спецификации WAI-ARIA "из коробки".`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Снижение затрат на поддержку (TCO)`}),`: бизнес-логика тестируется один раз на уровне Конструктора. Тестирование конкретных дизайн-систем фокусируется только на токенах и верстке.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистота кода и скорость разработки`}),`: разработчик освобожден от написания бойлерплейта и сложных обработчиков — новый компонент создается за считанные минуты подключением готового класса конструктора.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`функциональные-возможности-dxtmishaconstructor`,children:`Функциональные возможности @dxtmisha/constructor`}),`
`,c.jsx(t.p,{children:`Конструктор закрывает все ключевые задачи современной фронтенд-разработки:`}),`
`,c.jsx(t.h3,{id:`1-формы-и-ввод-данных`,children:`1. Формы и ввод данных`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Текстовые поля и маски`}),`: `,c.jsx(t.code,{children:`Input`}),`, `,c.jsx(t.code,{children:`InputPhone`}),` (с международными кодами стран и автоформатированием), `,c.jsx(t.code,{children:`InputCode`}),` (для SMS/2FA), `,c.jsx(t.code,{children:`InputImage`}),` и `,c.jsx(t.code,{children:`ImageCrop`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Элементы выбора`}),`: `,c.jsx(t.code,{children:`Checkbox`}),`, `,c.jsx(t.code,{children:`Radio`}),`, `,c.jsx(t.code,{children:`Switch`}),`, `,c.jsx(t.code,{children:`SegmentControl`}),`, `,c.jsx(t.code,{children:`Chip`}),`, `,c.jsx(t.code,{children:`ChipGroup`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Селекты и выпадающие списки`}),`: `,c.jsx(t.code,{children:`Select`}),`, `,c.jsx(t.code,{children:`SelectValue`}),`, `,c.jsx(t.code,{children:`SelectableArea`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Служебные элементы форм`}),`: автоматические счетчики символов (`,c.jsx(t.code,{children:`FieldCounter`}),`), сообщения валидации и подсказок (`,c.jsx(t.code,{children:`FieldMessage`}),`), адаптивные лейблы (`,c.jsx(t.code,{children:`FieldLabel`}),`).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`2-оверлеи-диалоги-и-всплывающие-окна`,children:`2. Оверлеи, диалоги и всплывающие окна`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Модальные интерфейсы`}),`: `,c.jsx(t.code,{children:`Modal`}),`, `,c.jsx(t.code,{children:`Dialog`}),`, `,c.jsx(t.code,{children:`Window`}),`, `,c.jsx(t.code,{children:`ActionSheet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Всплывающие элементы`}),`: `,c.jsx(t.code,{children:`Tooltip`}),`, `,c.jsx(t.code,{children:`Menu`}),`, `,c.jsx(t.code,{children:`MenuButton`}),`, `,c.jsx(t.code,{children:`MenuCountry`}),`, `,c.jsx(t.code,{children:`MenuLanguage`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Уведомления`}),`: `,c.jsx(t.code,{children:`Snackbar`}),`, `,c.jsx(t.code,{children:`SnackbarItem`}),` с очередями показа.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Встроенная механика оверлеев`}),`: автоматический захват фокуса (Focus Trap), блокировка скролла страницы при открытии, закрытие по `,c.jsx(t.code,{children:`Escape`}),` и клику вне области (Click Outside), позиционирование относительно якорных элементов (Anchor).`]}),`
`]}),`
`,c.jsx(t.h3,{id:`3-навигация-и-списки`,children:`3. Навигация и списки`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Навигационные структуры`}),`: `,c.jsx(t.code,{children:`NavigationRail`}),`, `,c.jsx(t.code,{children:`Tabs`}),`, `,c.jsx(t.code,{children:`TabsNavigation`}),`, `,c.jsx(t.code,{children:`Breadcrumbs`}),`, `,c.jsx(t.code,{children:`Pagination`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Списки и аккордеоны`}),`: `,c.jsx(t.code,{children:`Accordion`}),`, `,c.jsx(t.code,{children:`List`}),`, `,c.jsx(t.code,{children:`ListMenu`}),`, `,c.jsx(t.code,{children:`ListGroup`}),`, `,c.jsx(t.code,{children:`ListItem`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`4-отображение-данных-и-контент`,children:`4. Отображение данных и контент`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Таблицы`}),`: `,c.jsx(t.code,{children:`Table`}),`, `,c.jsx(t.code,{children:`TableFlex`}),`, `,c.jsx(t.code,{children:`TableHeaderItem`}),`, `,c.jsx(t.code,{children:`TableRecord`}),` (поддержка сортировки, выбора строк и адаптивных колонок).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Индикаторы и скелетоны`}),`: `,c.jsx(t.code,{children:`Skeleton`}),`, `,c.jsx(t.code,{children:`Progress`}),`, `,c.jsx(t.code,{children:`ProgressBar`}),`, `,c.jsx(t.code,{children:`Badge`}),`, `,c.jsx(t.code,{children:`Avatar`}),`, `,c.jsx(t.code,{children:`Bullet`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Форматирование`}),`: `,c.jsx(t.code,{children:`FormattedNumber`}),`, `,c.jsx(t.code,{children:`FormattedUnit`}),`.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`5-анимации-скролл-и-интерактивность`,children:`5. Анимации, скролл и интерактивность`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Скролл и фиксация`}),`: `,c.jsx(t.code,{children:`Headroom`}),`, `,c.jsx(t.code,{children:`ScrollSticky`}),`, `,c.jsx(t.code,{children:`HorizontalScroll`}),`, `,c.jsx(t.code,{children:`Scrollbar`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Анимации движения`}),`: `,c.jsx(t.code,{children:`MotionAxis`}),`, `,c.jsx(t.code,{children:`MotionFlip`}),`, `,c.jsx(t.code,{children:`MotionTransform`}),`, `,c.jsx(t.code,{children:`MotionSticky`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интерактивные эффекты`}),`: `,c.jsx(t.code,{children:`Ripple`}),`, `,c.jsx(t.code,{children:`DraggableWrapper`}),`, `,c.jsx(t.code,{children:`Dropzone`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`поддерживающие-пакеты-экосистемы`,children:`Поддерживающие пакеты экосистемы`}),`
`,c.jsx(t.p,{children:`Для полноценной работы конструктора в экосистеме предусмотрены специализированные пакеты:`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/styles`})}),` — SCSS-фреймворк с системой токенов, двухуровневой прозрачностью, адаптивными миксинами и динамическими палитрами (`,c.jsx(t.code,{children:`paletteBackgroundColor`}),`, `,c.jsx(t.code,{children:`paletteColor`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/functional`})}),` — утилиты для Vue 3 Composition API, SSR-изоляция (`,c.jsx(t.code,{children:`ServerStorage`}),`), интернационализация (i18n) и централизованный менеджер иконок (`,c.jsx(t.code,{children:`Icons`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:c.jsx(t.code,{children:`@dxtmisha/scripts`})}),` — CLI-утилиты для скаффолдинга компонентов (`,c.jsx(t.code,{children:`dxt-ui`}),`), сборки библиотек (`,c.jsx(t.code,{children:`dxt-library`}),`) и формирования документации.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`репозиторий-проекта`,children:`Репозиторий проекта`}),`
`,c.jsx(t.p,{children:c.jsx(t.a,{href:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`,rel:`nofollow`,children:`https://github.com/dxtmisha/dxt-ui/tree/main/packages/constructor`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};