import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-build-packages - Сборка пакетов`}),`
`,c.jsx(n.h1,{id:`dxt-build-packages`,children:`dxt-build-packages`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-build-packages`}),` обеспечивает автоматическую инкрементальную сборку npm-пакетов в рабочем пространстве монорепозитория. Инструмент использует класс `,c.jsx(n.code,{children:`BuildPackages`}),` и обертку `,c.jsx(n.code,{children:`PackageFile`}),` для сканирования директорий пакетов, сортировки их по приоритету сборки, отслеживания изменений версий через локальный лог-кэш и компиляции только тех пакетов, версии которых обновились.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Сканирует директорию пакетов (`,c.jsx(n.code,{children:`packages/`}),`) и находит все активные модули, содержащие валидный файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Сортировка по приоритету сборки (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`: Автоматически упорядочивает пакеты по свойству `,c.jsx(n.code,{children:`ui-priority`}),` из `,c.jsx(n.code,{children:`package.json`}),` (по умолчанию `,c.jsx(n.code,{children:`500`}),`), обеспечивая корректный порядок сборки зависимостей от базовых пакетов к высокоуровневым.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальное кэширование на основе версий`}),`: Предотвращает повторную сборку неизмененных пакетов, сохраняя версии в локальном кэше логов. Сборка выполняется только при обнаружении новой или измененной версии.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Пользовательский код сборки (`,c.jsx(n.code,{children:`--code`}),`)`]}),`: Возможность переопределить команду сборки (например, `,c.jsx(n.code,{children:`dxt-build-packages --code=types`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Пользовательский лог-файл и `,c.jsx(n.code,{children:`.gitignore`}),` (`,c.jsx(n.code,{children:`--log`}),`)`]}),`: Возможность указать имя файла лога (например, `,c.jsx(n.code,{children:`--log=ui-types`}),`), при этом путь к файлу автоматически регистрируется в `,c.jsx(n.code,{children:`.gitignore`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный выбор скрипта сборки`}),`: При отсутствии явной команды автоматически выбирает первую доступную команду сборки из `,c.jsx(n.code,{children:`package.json`}),` в строгом порядке приоритета: `,c.jsx(n.code,{children:`prepublishOnly`}),`, затем `,c.jsx(n.code,{children:`build-recovery`}),`, затем `,c.jsx(n.code,{children:`build`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Исключение тестовых пакетов`}),`: Автоматически пропускает пакеты, помеченные свойством `,c.jsx(n.code,{children:`"ui-test": true`}),` в `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс сборки пакетов выполняет следующий пошаговый алгоритм:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование и загрузка кэша`}),`: Класс `,c.jsx(n.code,{children:`BuildPackages`}),` считывает файл кэша логов (`,c.jsx(n.code,{children:`./logs/ui-build.log.json`}),` или пользовательский файл) и сканирует рабочую директорию пакетов (`,c.jsx(n.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация пакетов`}),`: Для каждой папки создается экземпляр `,c.jsx(n.code,{children:`PackageFile`}),`. Отфильтровываются папки без `,c.jsx(n.code,{children:`package.json`}),` и тестовые пакеты (`,c.jsx(n.code,{children:`"ui-test": true`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сортировка по приоритету`}),`: Оставшиеся пакеты сортируются по возрастанию значения `,c.jsx(n.code,{children:`ui-priority`}),` (при отсутствии свойства используется значение по умолчанию `,c.jsx(n.code,{children:`500`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка согласованности версий`}),`: Для каждого пакета проверяется соответствие текущей версии в `,c.jsx(n.code,{children:`package.json`}),` значению из кэша логов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Выполнение команды сборки`}),`: Если версия изменилась (или пакет собирается впервые):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Если задан `,c.jsx(n.code,{children:`--code`}),`, выполняется переданная команда или `,c.jsx(n.code,{children:`npm run <code-name>`}),`.`]}),`
`,c.jsxs(n.li,{children:[`Иначе скрипт сборки определяется по порядку приоритета в `,c.jsx(n.code,{children:`package.json`}),` (`,c.jsx(n.code,{children:`prepublishOnly`}),` -> `,c.jsx(n.code,{children:`build-recovery`}),` -> `,c.jsx(n.code,{children:`build`}),`).`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обновление логов`}),`: При успешном выполнении сборки версия пакета фиксируется в оперативной памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение кэша и обновление .gitignore`}),`: Если хотя бы один пакет был собран (`,c.jsx(n.code,{children:`changed > 0`}),`), обновленный кэш сохраняется на диск, а путь к файлу лога добавляется в `,c.jsx(n.code,{children:`.gitignore`}),`. Если изменений не было, выводится сообщение `,c.jsx(n.code,{children:`Build packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.p,{children:`Запустите команду сборки пакетов через CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`# Стандартная инкрементальная сборка пакетов
npx dxt-build-packages

# Сборка типов с отдельным лог-файлом
npx dxt-build-packages --code=types --log=ui-types
`})}),`
`,c.jsxs(n.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(n.code,{children:`package.json`}),` корневого репозитория:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "build:packages": "dxt-build-packages",
    "build:types": "dxt-build-packages --code=types --log=ui-types"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`доступные-флаги-cli`,children:`Доступные флаги CLI`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-c, --code <CODE>`}),`: Пользовательская команда или имя скрипта для выполнения (например, `,c.jsx(n.code,{children:`types`}),` или `,c.jsx(n.code,{children:`npm run build:prod`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-d, --dir <DIR>`}),`: Путь к директории пакетов (по умолчанию `,c.jsx(n.code,{children:`packages`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`-l, --log <LOG>`}),`: Пользовательское имя или путь к файлу лога сборки (по умолчанию `,c.jsx(n.code,{children:`ui-build.log.json`}),` в папке `,c.jsx(n.code,{children:`logs/`}),`).`]}),`
`]}),`
`,c.jsx(n.h2,{id:`дополнительная-информация`,children:`Дополнительная информация`}),`
`,c.jsxs(n.h3,{id:`управление-приоритетом-сборки-ui-priority`,children:[`Управление приоритетом сборки (`,c.jsx(n.code,{children:`ui-priority`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Чтобы базовые библиотеки (например, утилиты или базовые стили) собирались раньше зависимых компонентов, укажите числовой приоритет в `,c.jsx(n.code,{children:`package.json`}),` пакета (меньшее число означает более ранний запуск сборки):`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/functional-basic",
  "ui-priority": 100
}
`})}),`
`,c.jsxs(n.p,{children:[`Пакеты со значением `,c.jsx(n.code,{children:`ui-priority: 100`}),` будут скомпилированы раньше пакетов с `,c.jsx(n.code,{children:`ui-priority: 500`}),` или пакетов без указанного приоритета.`]}),`
`,c.jsxs(n.h3,{id:`исключение-тестовых-пакетов-ui-test`,children:[`Исключение тестовых пакетов (`,c.jsx(n.code,{children:`ui-test`}),`)`]}),`
`,c.jsxs(n.p,{children:[`Чтобы сборщик полностью игнорировал пакет, добавьте в его `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "ui-test": true
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};