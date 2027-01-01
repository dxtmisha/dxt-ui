import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-C1quEkYq.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/5. Сборка пакетов`}),`
`,c.jsx(t.h1,{id:`сборка-пакетов-монорепозитория`,children:`Сборка пакетов монорепозитория`}),`
`,c.jsxs(t.p,{children:[`В дизайн-системе `,c.jsx(t.strong,{children:`DXT UI`}),` процесс компиляции всех взаимосвязанных пакетов монорепозитория полностью автоматизирован с помощью утилиты `,c.jsx(t.code,{children:`dxt-build-packages`}),`. Разработчику больше не нужно вручную определять порядок сборки модулей или тратить время на повторную компиляцию неизмененных пакетов.`]}),`
`,c.jsx(t.p,{children:`Инструмент берет на себя весь сборочный конвейер, автоматически анализирует граф зависимостей через приоритеты и применяет инкрементальное кэширование.`}),`
`,c.jsx(t.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(t.h3,{id:`1-интеллектуальное-кэширование-и-мгновенный-инкрементальный-билд`,children:`1. Интеллектуальное кэширование и мгновенный инкрементальный билд`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-build-packages`}),` отслеживает состояние собранных пакетов через локальный файл кэша `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`. Если исходный код и версия пакета не изменялись с момента последней сборки, шаг компиляции мгновенно пропускается.`]}),`
`,c.jsxs(t.h3,{id:`2-гарантированный-порядок-сборки-через-приоритеты-ui-priority`,children:[`2. Гарантированный порядок сборки через приоритеты (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Каждый пакет в `,c.jsx(t.code,{children:`package.json`}),` может объявить свой сборочный приоритет `,c.jsx(t.code,{children:`ui-priority`}),`. Оркестратор строго упорядочивает сборку по возрастанию приоритета, компилируя фундаментальные базовые библиотеки (`,c.jsx(t.code,{children:`functional`}),`, `,c.jsx(t.code,{children:`styles`}),`, `,c.jsx(t.code,{children:`constructor`}),`) до зависимых от них компонентов (`,c.jsx(t.code,{children:`d1`}),`) и документации.`]}),`
`,c.jsx(t.h3,{id:`3-автоматический-выбор-скрипта-компиляции`,children:`3. Автоматический выбор скрипта компиляции`}),`
`,c.jsxs(t.p,{children:[`Оркестратор самостоятельно определяет наилучшую команду сборки для каждого пакета по прозрачной цепочке приоритетов: `,c.jsx(t.code,{children:`prepublishOnly`}),` -> `,c.jsx(t.code,{children:`build-recovery`}),` -> `,c.jsx(t.code,{children:`build`}),`.`]}),`
`,c.jsx(t.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(t.h3,{id:`шаг-1-настройте-конфигурацию-packagejson`,children:`Шаг 1. Настройте конфигурацию package.json`}),`
`,c.jsxs(t.p,{children:[`В файле `,c.jsx(t.code,{children:`package.json`}),` каждого пакета убедитесь в наличии скрипта сборки и при необходимости укажите приоритет `,c.jsx(t.code,{children:`ui-priority`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.0",
  "ui-priority": 400,
  "scripts": {
    "build": "vite build",
    "prepublishOnly": "npm run build"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`шаг-2-запустите-команду-сборки`,children:`Шаг 2. Запустите команду сборки`}),`
`,c.jsxs(t.p,{children:[`Выполните команду `,c.jsx(t.code,{children:`dxt-build-packages`}),` в терминале:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`npx dxt-build-packages
`})}),`
`,c.jsxs(t.p,{children:[`Сборщик просканирует директорию `,c.jsx(t.code,{children:`packages/`}),`, отсортирует найденные пакеты по приоритетам и скомпилирует только те, у которых изменилась версия:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages changed: 2
`})}),`
`,c.jsx(t.p,{children:`Если ни один пакет не требует обновления, сборщик завершит работу без лишних действий:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-text`,children:`Build packages(14)...
Build packages - no changes
`})}),`
`,c.jsx(t.h3,{id:`шаг-3-изучите-кэш-сборки`,children:`Шаг 3. Изучите кэш сборки`}),`
`,c.jsxs(t.p,{children:[`После завершения процесса версии скомпилированных пакетов автоматически сохраняются в `,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "@dxtmisha/functional-basic": "1.0.0",
  "@dxtmisha/functional": "1.0.0",
  "@dxtmisha/styles": "1.0.0",
  "@dxtmisha/constructor": "1.0.0",
  "@dxtmisha/d1": "1.0.0"
}
`})}),`
`,c.jsx(t.h3,{id:`шаг-4-пересборка-при-обновлении-кода`,children:`Шаг 4. Пересборка при обновлении кода`}),`
`,c.jsxs(t.p,{children:[`Когда вы вносите изменения в пакет и обновляете его версию в `,c.jsx(t.code,{children:`package.json`}),`, повторный запуск `,c.jsx(t.code,{children:`npx dxt-build-packages`}),` автоматически обнаружит несовпадение с версией в логе и пересоберет только данный пакет.`]}),`
`,c.jsxs(t.h2,{id:`управление-приоритетами-сборки-ui-priority`,children:[`Управление приоритетами сборки (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Числовое свойство `,c.jsx(t.code,{children:`ui-priority`}),` в `,c.jsx(t.code,{children:`package.json`}),` задает последовательность компиляции. Чем меньше значение, тем раньше собирается пакет:`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`100 – 200 (Базовые утилиты и стили)`}),`: Фундаментальные библиотеки без внешних зависимостей внутри монорепозитория (`,c.jsx(t.code,{children:`@dxtmisha/functional-basic`}),`, `,c.jsx(t.code,{children:`@dxtmisha/functional`}),`, `,c.jsx(t.code,{children:`@dxtmisha/styles`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`300 – 400 (Абстракции и конструкторы)`}),`: Ядро компонентов и протоколы (`,c.jsx(t.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(t.code,{children:`@dxtmisha/mcp`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`500 (Стандартный приоритет)`}),`: Библиотеки готовых UI-компонентов и дизайн-системы (`,c.jsx(t.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(t.code,{children:`@dxtmisha/figma`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`600 – 900 (Интеграции и документация)`}),`: Верхнеуровневые потребители и сборочные приложения (`,c.jsx(t.code,{children:`@dxtmisha/wiki`}),`, `,c.jsx(t.code,{children:`@dxtmisha/storybook`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`специальные-параметры-packagejson`,children:`Специальные параметры package.json`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-priority`}),` (number)`]}),`: Вес пакета в очереди сборки (по умолчанию `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[c.jsx(t.code,{children:`ui-test`}),` (boolean)`]}),`: Если установлено в `,c.jsx(t.code,{children:`true`}),`, пакет считается тестовым и полностью исключается из процесса автоматической сборки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Приоритет выбора скриптов`}),`: Оркестратор проверяет `,c.jsx(t.code,{children:`scripts`}),` пакета и запускает первую найденную команду: `,c.jsx(t.code,{children:`prepublishOnly`}),`, затем `,c.jsx(t.code,{children:`build-recovery`}),`, затем `,c.jsx(t.code,{children:`build`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`преимущества-перед-ручной-сборкой`,children:`Преимущества перед ручной сборкой`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Экономия до 90% времени`}),`: Компилируются только реально изменившиеся модули.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Исключение циклических и сломанных зависимостей`}),`: Гарантированная сборка базовых библиотек до компонентов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Чистый лог и прозрачность`}),`: Полный учет текущего состояния сборок в локальном файле кэша.`]}),`
`]})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};