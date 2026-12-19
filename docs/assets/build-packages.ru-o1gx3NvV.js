import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/5. Сборка пакетов`}),`
`,c.jsx(n.h1,{id:`сборка-пакетов-монорепозитория`,children:`Сборка пакетов монорепозитория`}),`
`,c.jsxs(n.p,{children:[`В дизайн-системе `,c.jsx(n.strong,{children:`DXT UI`}),` процесс компиляции всех взаимосвязанных пакетов монорепозитория полностью автоматизирован с помощью утилиты `,c.jsx(n.code,{children:`dxt-build-packages`}),`. Разработчику больше не нужно вручную определять порядок сборки модулей или тратить время на повторную компиляцию неизмененных пакетов.`]}),`
`,c.jsx(n.p,{children:`Инструмент берет на себя весь сборочный конвейер, автоматически анализирует граф зависимостей через приоритеты и применяет инкрементальное кэширование.`}),`
`,c.jsx(n.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(n.h3,{id:`1-интеллектуальное-кэширование-и-мгновенный-инкрементальный-билд`,children:`1. Интеллектуальное кэширование и мгновенный инкрементальный билд`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-build-packages`}),` отслеживает состояние собранных пакетов через локальный файл кэша `,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),`. Если исходный код и версия пакета не изменялись с момента последней сборки, шаг компиляции мгновенно пропускается.`]}),`
`,c.jsxs(n.h3,{id:`2-гарантированный-порядок-сборки-через-приоритеты-ui-priority`,children:[`2. Гарантированный порядок сборки через приоритеты (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Каждый пакет в `,c.jsx(n.code,{children:`package.json`}),` может объявить свой сборочный приоритет `,c.jsx(n.code,{children:`ui-priority`}),`. Оркестратор строго упорядочивает сборку по возрастанию приоритета, компилируя фундаментальные базовые библиотеки (`,c.jsx(n.code,{children:`functional`}),`, `,c.jsx(n.code,{children:`styles`}),`, `,c.jsx(n.code,{children:`constructor`}),`) до зависимых от них компонентов (`,c.jsx(n.code,{children:`d1`}),`) и документации.`]}),`
`,c.jsx(n.h3,{id:`3-автоматический-выбор-скрипта-компиляции`,children:`3. Автоматический выбор скрипта компиляции`}),`
`,c.jsxs(n.p,{children:[`Оркестратор самостоятельно определяет наилучшую команду сборки для каждого пакета по прозрачной цепочке приоритетов: `,c.jsx(n.code,{children:`prepublishOnly`}),` -> `,c.jsx(n.code,{children:`build-recovery`}),` -> `,c.jsx(n.code,{children:`build`}),`.`]}),`
`,c.jsx(n.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(n.h3,{id:`шаг-1-настройте-конфигурацию-packagejson`,children:`Шаг 1. Настройте конфигурацию package.json`}),`
`,c.jsxs(n.p,{children:[`В файле `,c.jsx(n.code,{children:`package.json`}),` каждого пакета убедитесь в наличии скрипта сборки и при необходимости укажите приоритет `,c.jsx(n.code,{children:`ui-priority`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.0",
  "ui-priority": 400,
  "scripts": {
    "build": "vite build",
    "prepublishOnly": "npm run build"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-запустите-команду-сборки`,children:`Шаг 2. Запустите команду сборки`}),`
`,c.jsxs(n.p,{children:[`Выполните команду `,c.jsx(n.code,{children:`dxt-build-packages`}),` в терминале:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-packages
`})}),`
`,c.jsxs(n.p,{children:[`Сборщик просканирует директорию `,c.jsx(n.code,{children:`packages/`}),`, отсортирует найденные пакеты по приоритетам и скомпилирует только те, у которых изменилась версия:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Build packages(14)...
Build packages changed: 2
`})}),`
`,c.jsx(n.p,{children:`Если ни один пакет не требует обновления, сборщик завершит работу без лишних действий:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Build packages(14)...
Build packages - no changes
`})}),`
`,c.jsx(n.h3,{id:`шаг-3-изучите-кэш-сборки`,children:`Шаг 3. Изучите кэш сборки`}),`
`,c.jsxs(n.p,{children:[`После завершения процесса версии скомпилированных пакетов автоматически сохраняются в `,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "@dxtmisha/functional-basic": "1.0.0",
  "@dxtmisha/functional": "1.0.0",
  "@dxtmisha/styles": "1.0.0",
  "@dxtmisha/constructor": "1.0.0",
  "@dxtmisha/d1": "1.0.0"
}
`})}),`
`,c.jsx(n.h3,{id:`шаг-4-пересборка-при-обновлении-кода`,children:`Шаг 4. Пересборка при обновлении кода`}),`
`,c.jsxs(n.p,{children:[`Когда вы вносите изменения в пакет и обновляете его версию в `,c.jsx(n.code,{children:`package.json`}),`, повторный запуск `,c.jsx(n.code,{children:`npx dxt-build-packages`}),` автоматически обнаружит несовпадение с версией в логе и пересоберет только данный пакет.`]}),`
`,c.jsxs(n.h2,{id:`управление-приоритетами-сборки-ui-priority`,children:[`Управление приоритетами сборки (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Числовое свойство `,c.jsx(n.code,{children:`ui-priority`}),` в `,c.jsx(n.code,{children:`package.json`}),` задает последовательность компиляции. Чем меньше значение, тем раньше собирается пакет:`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`100 – 200 (Базовые утилиты и стили)`}),`: Фундаментальные библиотеки без внешних зависимостей внутри монорепозитория (`,c.jsx(n.code,{children:`@dxtmisha/functional-basic`}),`, `,c.jsx(n.code,{children:`@dxtmisha/functional`}),`, `,c.jsx(n.code,{children:`@dxtmisha/styles`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`300 – 400 (Абстракции и конструкторы)`}),`: Ядро компонентов и протоколы (`,c.jsx(n.code,{children:`@dxtmisha/constructor`}),`, `,c.jsx(n.code,{children:`@dxtmisha/mcp`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`500 (Стандартный приоритет)`}),`: Библиотеки готовых UI-компонентов и дизайн-системы (`,c.jsx(n.code,{children:`@dxtmisha/d1`}),`, `,c.jsx(n.code,{children:`@dxtmisha/figma`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`600 – 900 (Интеграции и документация)`}),`: Верхнеуровневые потребители и сборочные приложения (`,c.jsx(n.code,{children:`@dxtmisha/wiki`}),`, `,c.jsx(n.code,{children:`@dxtmisha/storybook`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`специальные-параметры-packagejson`,children:`Специальные параметры package.json`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-priority`}),` (number)`]}),`: Вес пакета в очереди сборки (по умолчанию `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-test`}),` (boolean)`]}),`: Если установлено в `,c.jsx(n.code,{children:`true`}),`, пакет считается тестовым и полностью исключается из процесса автоматической сборки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Приоритет выбора скриптов`}),`: Оркестратор проверяет `,c.jsx(n.code,{children:`scripts`}),` пакета и запускает первую найденную команду: `,c.jsx(n.code,{children:`prepublishOnly`}),`, затем `,c.jsx(n.code,{children:`build-recovery`}),`, затем `,c.jsx(n.code,{children:`build`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`преимущества-перед-ручной-сборкой`,children:`Преимущества перед ручной сборкой`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Экономия до 90% времени`}),`: Компилируются только реально изменившиеся модули.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Исключение циклических и сломанных зависимостей`}),`: Гарантированная сборка базовых библиотек до компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Чистый лог и прозрачность`}),`: Полный учет текущего состояния сборок в локальном файле кэша.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};