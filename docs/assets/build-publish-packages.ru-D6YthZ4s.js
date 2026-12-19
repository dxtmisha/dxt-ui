import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/7. Команды/dxt-build-publish-packages - Публикация пакетов`}),`
`,c.jsx(n.h1,{id:`dxt-build-publish-packages`,children:`dxt-build-publish-packages`}),`
`,c.jsxs(n.p,{children:[`Команда `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` обеспечивает автоматическую инкрементальную публикацию npm-пакетов в рабочем пространстве монорепозитория. Инструмент использует класс `,c.jsx(n.code,{children:`BuildPublishPackages`}),` и обертку `,c.jsx(n.code,{children:`PackageFile`}),` для сканирования директорий пакетов, проверки обновлений версий через локальный лог-кэш и публикации новых релизов в реестр npm.`]}),`
`,c.jsx(n.h2,{id:`ключевые-возможности`,children:`Ключевые возможности`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Автоматическое сканирование монорепозитория`}),`: Обнаруживает активные директории пакетов внутри папки `,c.jsx(n.code,{children:`/packages/`}),`, содержащие корректный файл `,c.jsx(n.code,{children:`package.json`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Инкрементальное кэширование на основе версий`}),`: Избегает избыточных повторных публикаций благодаря ведению локального кэша в файле `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`. Публикация пакета запускается только в том случае, если его версия в `,c.jsx(n.code,{children:`package.json`}),` изменилась по сравнению с сохраненной в кэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеллектуальный выбор скриптов публикации`}),`: Автоматически выполняет скрипт `,c.jsx(n.code,{children:`"publish-to-npm"`}),`, если он определен в `,c.jsx(n.code,{children:`package.json`}),`, с переходом на стандартную команду `,c.jsx(n.code,{children:`npm publish --access public`}),`, если кастомный скрипт отсутствует.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация базовых версий`}),`: Автоматически регистрирует существующие пакеты при первом запуске, если они отсутствуют в лог-кэше.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Исключение из публикации`}),`: Автоматически пропускает пакеты, помеченные как приватные (`,c.jsx(n.code,{children:`"private": true`}),` в `,c.jsx(n.code,{children:`package.json`}),`) или содержащие свойство `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Прозрачный вывод процесса`}),`: Логирует подробный вывод stdout и stderr процесса публикации в консоль в реальном времени.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`как-это-работает`,children:`Как это работает?`}),`
`,c.jsx(n.p,{children:`Процесс публикации пакетов выполняет следующий пошаговый алгоритм:`}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сканирование и загрузка кэша`}),`: Класс `,c.jsx(n.code,{children:`BuildPublishPackages`}),` считывает файл кэша публикаций `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),` и сканирует рабочую директорию пакетов (`,c.jsx(n.code,{children:`packages/`}),`).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Фильтрация пакетов`}),`: Для каждой папки создается обертка `,c.jsx(n.code,{children:`PackageFile`}),`. Отфильтровываются папки без `,c.jsx(n.code,{children:`package.json`}),`, а также пакеты с `,c.jsx(n.code,{children:`"private": true`}),` или `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Проверка состояния публикации`}),`:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Первичная регистрация`}),`: Если пакет отсутствует в лог-кэше (`,c.jsx(n.code,{children:`this.log[name] === undefined`}),`), его текущая версия вносится в кэш без вызова команды публикации.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Обновление версии`}),`: Если пакет уже зарегистрирован в логе и его версия в `,c.jsx(n.code,{children:`package.json`}),` отличается от кэшированной (`,c.jsx(n.code,{children:`isUpdate`}),`):`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Если существует скрипт `,c.jsx(n.code,{children:`"publish-to-npm"`}),`, выполняется команда `,c.jsx(n.code,{children:`npm run publish-to-npm`}),`.`]}),`
`,c.jsxs(n.li,{children:[`В противном случае выполняется команда `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Синхронизация логов`}),`: При успешном завершении публикации новая версия пакета фиксируется в оперативной памяти.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сохранение кэша`}),`: Если один или несколько пакетов были зарегистрированы или опубликованы (`,c.jsx(n.code,{children:`changed > 0`}),`), обновленный кэш сохраняется на диск в `,c.jsx(n.code,{children:`./logs/ui-publish.log.json`}),`. Если изменений не было, выводится сообщение `,c.jsx(n.code,{children:`Publish packages - no changes`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование`,children:`Использование`}),`
`,c.jsx(n.p,{children:`Запустите команду публикации через CLI:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsxs(n.p,{children:[`Либо добавьте вызов в скрипты `,c.jsx(n.code,{children:`package.json`}),` корневого репозитория:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "publish:packages": "dxt-build-publish-packages"
  }
}
`})}),`
`,c.jsx(n.h2,{id:`дополнительная-информация`,children:`Дополнительная информация`}),`
`,c.jsxs(n.h3,{id:`файл-кэширования-логов-ui-publishlogjson`,children:[`Файл кэширования логов (`,c.jsx(n.code,{children:`ui-publish.log.json`}),`)`]}),`
`,c.jsx(n.p,{children:`Локальный кэш версий хранится по пути:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{children:`./logs/ui-publish.log.json
`})}),`
`,c.jsxs(n.p,{children:[`Если вы хотите принудительно переопубликовать все пакеты независимо от их текущих версий, вы можете удалить этот файл или очистить его содержимое до `,c.jsx(n.code,{children:`{}`}),`.`]}),`
`,c.jsx(n.h3,{id:`исключение-пакетов-из-публикации`,children:`Исключение пакетов из публикации`}),`
`,c.jsxs(n.p,{children:[`Если вы хотите, чтобы публикатор игнорировал конкретный пакет, добавьте одно из следующих свойств в его файл `,c.jsx(n.code,{children:`package.json`}),`:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "private": true
}
`})}),`
`,c.jsx(n.p,{children:`или:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "ui-no-publish": true
}
`})}),`
`,c.jsx(n.h3,{id:`кастомная-команда-публикации`,children:`Кастомная команда публикации`}),`
`,c.jsxs(n.p,{children:[`Вы можете настроить специализированный скрипт публикации в секции `,c.jsx(n.code,{children:`scripts`}),` файла `,c.jsx(n.code,{children:`package.json`}),` конкретного пакета:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "scripts": {
    "publish-to-npm": "npm publish --access public --tag next"
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};