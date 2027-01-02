import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/1. UI/properties/2. Структура`}),`
`,c.jsx(t.h1,{id:`структура`,children:`Структура`}),`
`,c.jsxs(t.p,{children:[`Файл `,c.jsx(t.code,{children:`properties.json`}),` имеет древовидную структуру. Ключи на каждом уровне могут выступать в качестве имен (селекторов) или служебных настроек. Само значение (листовой узел) представляет собой конфигурационный объект `,c.jsx(t.code,{children:`PropertyItem`}),`. Любое стандартное CSS свойство, указанное как ключ, будет преобразовано в правильный CSS синтаксис.`]}),`
`,c.jsxs(t.p,{children:[`Ниже приведена базовая структура, демонстрирующая определение стилей, модификаторов состояний (`,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`disabled`}),`) и вариаций, которые транслируются во Vue Props.`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}",
  
  "hover": {
    "gradient-opacity": "{sys.opacity.hover}"
  },

  "disabled": {
    "color": "{sys.palette.onSurface}",
    "color-opacity": "{sys.opacity.surface.disabled}"
  },

  "~primary": {
    "color": "{sys.palette.onPrimary}",
    "palette-background": "{sys.palette.primary}",
    "active": {
      "box-shadow": "{sys.shadow.lg}"
    },
    "_category": "style",
    "_default": true
  },

  "~size": {
    "sm": {
      "height": "{ref.spacing.10}"
    },
    "md": {
      "height": "{ref.spacing.12}"
    },
    "_default": "md"
  }
}
`})}),`
`,c.jsx(t.p,{children:`Генератор свойств обрабатывает данную структуру по следующим правилам компиляции:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Ключи физических свойств (например, `,c.jsx(t.code,{children:`padding`}),`) генерируются как свойства CSS-класса `,c.jsx(t.code,{children:`.component`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Ссылки на дизайн-токены в формате `,c.jsx(t.code,{children:`{...}`}),` разрешаются в соответствующие CSS-переменные дизайн-системы.`]}),`
`,c.jsxs(t.li,{children:[`Вариации свойств, отмеченные префиксом `,c.jsx(t.code,{children:`~`}),`, преобразуются в CSS-модификаторы (например, `,c.jsx(t.code,{children:`--primary`}),`) и транслируются в интерфейс компонента (props TypeScript).`]}),`
`]}),`
`,c.jsx(t.p,{children:`Сгенерированный SCSS-код:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-scss`,children:`.component {
  padding: calc(var(--sys-height) * var(--sys-spacing-adaptive-md));

  /* Псевдоклассы состояний */
  &:hover {
    --component-gradient-opacity: var(--sys-opacity-hover);
  }
  &:disabled {
    color: var(--sys-palette-onSurface);
    --component-color-opacity: var(--sys-opacity-surface-disabled);
  }

  /* Модификатор категории "style": --primary */
  &--primary {
    color: var(--sys-palette-onPrimary);
    background-color: var(--sys-palette-primary);
    
    &:active {
      box-shadow: var(--sys-shadow-lg);
    }
  }

  /* Модификаторы группы "size" */
  &--size-sm { height: var(--ref-spacing-10); }
  &--size-md { height: var(--ref-spacing-12); }
}
`})}),`
`,c.jsxs(t.p,{children:[`Сгенерированный интерфейс Vue Props (`,c.jsx(t.code,{children:`props.ts`}),`):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`type PropsToken = {
  // :type [!] System label / Системная метка
  primary?: boolean
  size?: 'sm' | 'md'
  // :type [!] System label / Системная метка
}

export const defaults: object = {
  // :default [!] System label / Системная метка
  primary: true,
  size: 'md'
  // :default [!] System label / Системная метка
}
`})}),`
`,c.jsx(t.p,{children:`Сгенерированная логика привязки классов:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`const classesToken = computed<ConstrClasses>(() => ({
  main: {
    // :classes-values [!] System label / Системная метка
    'component': true,
    'component--primary': props.primary,
    [\`component--size--\${props.size}\`]: inArray(propsValues.size, props.size)
    // :classes-values [!] System label / Системная метка
  }
}))
`})}),`
`,c.jsx(t.h2,{id:`иерархия-ключей`,children:`Иерархия ключей`}),`
`,c.jsx(t.p,{children:`Стандартный паттерн иерархии ключей:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[`Корневой узел — `,c.jsx(t.code,{children:`[Название группы или дизайна]`}),` (например, `,c.jsx(t.code,{children:`ui`}),`, `,c.jsx(t.code,{children:`d1`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Подузел — `,c.jsx(t.code,{children:`[Название компонента]`}),` (например, `,c.jsx(t.code,{children:`component`}),`)`]}),`
`,c.jsxs(t.li,{children:[`Элементы — `,c.jsx(t.code,{children:`[Физические CSS-свойства или вложенные классы]`}),` (например, `,c.jsx(t.code,{children:`background`}),`, `,c.jsx(t.code,{children:`size`}),`, `,c.jsx(t.code,{children:`hover`}),`, `,c.jsx(t.code,{children:`--padding`}),`)`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование-ссылок`,children:`Использование ссылок`}),`
`,c.jsxs(t.p,{children:[`Значения, обёрнутые в фигурные скобки (например, `,c.jsx(t.code,{children:`"{sys.palette.primary}"`}),` или `,c.jsx(t.code,{children:`"{ref.spacing.10}"`}),`), позволяют динамически ссылаться на дизайн-токены системы. При сборке генератор автоматически заменяет их на реальные CSS-переменные или абсолютные значения.`]}),`
`,c.jsx(t.h2,{id:`служебные-флаги`,children:`Служебные флаги`}),`
`,c.jsxs(t.p,{children:[`Специальные ключи конфигурации (флаги) используются для управления генерацией стилей. Все они начинаются со знака подчеркивания `,c.jsx(t.code,{children:`_`}),`.`]}),`
`,c.jsx(t.h3,{id:`основные-идентификаторы`,children:`Основные идентификаторы`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_type: string`}),` — Определяет тип компонента или правила генерации (`,c.jsx(t.code,{children:`var`}),`, `,c.jsx(t.code,{children:`state`}),`, `,c.jsx(t.code,{children:`subclass`}),`, `,c.jsx(t.code,{children:`media`}),` и т.д.).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_category: string`}),` — Дополнительный определитель категории для сортировки или фильтрации.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`модификаторы-поведения`,children:`Модификаторы поведения`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_var: boolean`}),` — Заставляет генератор дополнительно создать CSS переменную `,c.jsx(t.code,{children:`--name: value`}),` для узла.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_state: boolean`}),` — Помечает текущий узел как состояние (аналог `,c.jsx(t.code,{children:`_type: "state"`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_subclass: boolean`}),` — Помечает текущий узел как подкласс.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_prop: boolean`}),` — Указывает, что это значение следует экспортировать как Vue/React Prop (реактивное свойство) в `,c.jsx(t.code,{children:`props.ts`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_theme: string`}),` — Привязывает текущие стили к конкретной теме.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`инструменты-значений`,children:`Инструменты значений`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_rename: string`}),` — Переопределяет название свойства или класса в конечном коде. (Например, ключ `,c.jsx(t.code,{children:`backgroundItem`}),`, но с `,c.jsx(t.code,{children:`_rename: "bg"`}),` класс выйдет `,c.jsx(t.code,{children:`.component__bg`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_replace: string`}),` — Позволяет полностью заменить финальное имя или структуру через шаблонное регулярное выражение.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullName: string`}),` — Жёстко задаёт полное название для CSS-класса/переменной, игнорируя древовидный контекст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_fullValue: string`}),` — Выводит значение "как есть", игнорируя парсинг чисел и пикселей.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_default: any`}),` — Разрешает назначить базовое значение (fallback) для компонента.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`управление-структурой`,children:`Управление структурой`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_important: boolean`}),` — Добавляет спецификатор `,c.jsx(t.code,{children:`!important`}),` к правилу.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_modification: boolean`}),` — Используется для обозначения свойств-модификаторов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_drag: string`}),` — Перетаскивает (внедряет) этот узел в другое место дерева во время сборки. Полезно для алиасов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_dragSetting: boolean`}),` — Включает перенос (наследование) внутренних настроек узла в его дочерние элементы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_settingClone: boolean`}),` — Клонирует текущие настройки конфигурации и распространяет их на вложенные уровни.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_style: boolean`}),` — Принудительно генерирует инлайн-стиль вместо класса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`_remove: boolean`}),` — Исключает данный узел из финальной генерации в SCSS/JS файлы.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};