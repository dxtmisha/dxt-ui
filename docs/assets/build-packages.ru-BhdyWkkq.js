import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-build-packages - Сборка пакетов`}),`
`,c.jsx(t.h1,{id:`dxt-build-packages`,children:`dxt-build-packages`}),`
`,c.jsxs(t.p,{children:[`Команда `,c.jsx(t.code,{children:`dxt-build-packages`}),` обеспечивает автоматическую инкрементальную сборку npm-пакетов в рабочем пространстве монорепозитория. Инструмент использует класс `,c.jsx(t.code,{children:`BuildPackages`}),` и обертку `,c.jsx(t.code,{children:`PackageFile`}),` для сканирования директорий пакетов, сортировки их по приоритету сборки, отслеживания изменений версий через локальный лог-кэш и компиляции только тех пакетов, версии которых обновились.`]}),`
`,c.jsx(t.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(t.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Сортировка по приоритету сборки (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`: Автоматически упорядочивает пакеты по свойству `,c.jsx(t.code,{children:`ui-priority`}),` из `,c.jsx(t.code,{children:`package.json`}),` (по умолчанию `,c.jsx(t.code,{children:`500`}),`), обеспечивая корректный порядок сборки зависимостей от базовых пакетов к высокоуровневым.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Инкрементальное кэширование на основе версий`}),`: Предотвращает повторную сборку неизмененных пакетов, сохраняя версии в локальном кэше логов. Сборка выполняется только при обнаружении новой или измененной версии.`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Пользовательский код сборки (`,c.jsx(t.code,{children:`--code`}),`)`]}),`: Возможность переопределить команду сборки (например, `,c.jsx(t.code,{children:`dxt-build-packages --code=types`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsxs(t.strong,{children:[`Пользовательский лог-файл и `,c.jsx(t.code,{children:`.gitignore`}),` (`,c.jsx(t.code,{children:`--log`}),`)`]}),`: Возможность указать имя файла лога (например, `,c.jsx(t.code,{children:`--log=ui-types`}),`), при этом путь к файлу автоматически регистрируется в `,c.jsx(t.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Интеллектуальный выбор скрипта сборки`}),`: При отсутствии явной команды автоматически выбирает первую доступную команду сборки из `,c.jsx(t.code,{children:`package.json`}),` в строгом порядке приоритета: `,c.jsx(t.code,{children:`prepublishOnly`}),`, затем `,c.jsx(t.code,{children:`build-recovery`}),`, затем `,c.jsx(t.code,{children:`build`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Исключение тестовых пакетов`}),`: Автоматически пропускает пакеты, помеченные свойством `,c.jsx(t.code,{children:`"ui-test": true`}),` в `,c.jsx(t.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(t.p,{children:`Процесс сборки пакетов выполняет следующий пошаговый алгоритм:`}),`
`,c.jsxs(t.ol,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сканирование и загрузка кэша`}),`: Класс `,c.jsx(t.code,{children:`BuildPackages`}),` считывает файл кэша логов (`,c.jsx(t.code,{children:`./logs/ui-build.log.json`}),` или пользовательский файл) и сканирует рабочую директорию пакетов (`,c.jsx(t.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Фильтрация пакетов`}),`: Для каждой папки создается экземпляр `,c.jsx(t.code,{children:`PackageFile`}),`. Отфильтровываются папки без `,c.jsx(t.code,{children:`package.json`}),` и тестовые пакеты (`,c.jsx(t.code,{children:`"ui-test": true`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сортировка по приоритету`}),`: Оставшиеся пакеты сортируются по возрастанию значения `,c.jsx(t.code,{children:`ui-priority`}),` (при отсутствии свойства используется значение по умолчанию `,c.jsx(t.code,{children:`500`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Проверка согласованности версий`}),`: Для каждого пакета проверяется соответствие текущей версии в `,c.jsx(t.code,{children:`package.json`}),` значению из кэша логов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Выполнение команды сборки`}),`: Если версия изменилась (или пакет собирается впервые):`,`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[`Если задан `,c.jsx(t.code,{children:`--code`}),`, выполняется переданная команда или `,c.jsx(t.code,{children:`npm run <code-name>`}),`.`]}),`
`,c.jsxs(t.li,{children:[`Иначе скрипт сборки определяется по порядку приоритета в `,c.jsx(t.code,{children:`package.json`}),` (`,c.jsx(t.code,{children:`prepublishOnly`}),` -> `,c.jsx(t.code,{children:`build-recovery`}),` -> `,c.jsx(t.code,{children:`build`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Обновление логов`}),`: При успешном выполнении сборки версия пакета фиксируется в оперативной памяти.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`Сохранение кэша и обновление .gitignore`}),`: Если хотя бы один пакет был собран (`,c.jsx(t.code,{children:`changed > 0`}),`), обновленный кэш сохраняется на диск, а путь к файлу лога добавляется в `,c.jsx(t.code,{children:`.gitignore`}),`. Если изменений не было, выводится сообщение `,c.jsx(t.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(t.p,{children:`Запустите команду сборки пакетов через CLI:`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-bash`,children:`# Стандартная инкрементальная сборка пакетов
npx dxt-build-packages

# Сборка типов с отдельным лог-файлом
npx dxt-build-packages --code=types --log=ui-types
`})}),`
`,c.jsxs(t.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(t.code,{children:`package.json`}),` корневого репозитория:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "scripts": {
    "build:packages": "dxt-build-packages",
    "build:types": "dxt-build-packages --code=types --log=ui-types"
  }
}
`})}),`
`,c.jsx(t.h3,{id:`доступные-флаги-cli`,children:`Доступные флаги CLI`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-c, --code <CODE>`}),`: Пользовательская команда или имя скрипта для выполнения (например, `,c.jsx(t.code,{children:`types`}),` или `,c.jsx(t.code,{children:`npm run build:prod`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-d, --dir <DIR>`}),`: Путь к директории пакетов (по умолчанию `,c.jsx(t.code,{children:`packages`}),`).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`-l, --log <LOG>`}),`: Пользовательское имя или путь к файлу лога сборки (по умолчанию `,c.jsx(t.code,{children:`ui-build.log.json`}),` в папке `,c.jsx(t.code,{children:`logs/`}),`).`]}),`
`]}),`
`,c.jsx(t.h2,{id:`дополнительная-информация`,children:`Дополнительная информация`}),`
`,c.jsxs(t.h3,{id:`управление-приоритетом-сборки-ui-priority`,children:[`Управление приоритетом сборки (`,c.jsx(t.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Чтобы базовые библиотеки (например, утилиты или базовые стили) собирались раньше зависимых компонентов, укажите числовой приоритет в `,c.jsx(t.code,{children:`package.json`}),` пакета (меньшее число означает более ранний запуск сборки):`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/functional-basic",
  "ui-priority": 100
}
`})}),`
`,c.jsxs(t.p,{children:[`Пакеты со значением `,c.jsx(t.code,{children:`ui-priority: 100`}),` будут скомпилированы раньше пакетов с `,c.jsx(t.code,{children:`ui-priority: 500`}),` или пакетов без указанного приоритета.`]}),`
`,c.jsxs(t.h3,{id:`исключение-тестовых-пакетов-ui-test`,children:[`Исключение тестовых пакетов (`,c.jsx(t.code,{children:`ui-test`}),`)`]}),`
`,c.jsxs(t.p,{children:[`Чтобы сборщик полностью игнорировал пакет, добавьте в его `,c.jsx(t.code,{children:`package.json`}),`:`]}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-json`,children:`{
  "ui-test": true
}
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};