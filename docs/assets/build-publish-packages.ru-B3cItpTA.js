import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/scripts/6. Публикация пакетов`}),`
`,c.jsx(n.h1,{id:`публикация-пакетов-в-реестр-npm`,children:`Публикация пакетов в реестр npm`}),`
`,c.jsxs(n.p,{children:[`В дизайн-системе `,c.jsx(n.strong,{children:`DXT UI`}),` процесс дистрибуции и релиза пакетов монорепозитория в реестр npm полностью автоматизирован с помощью утилиты `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),`. Разработчику больше не нужно вручную проверять опубликованные версии на npm, поочередно заходить в каждый каталог или опасаться конфликтов версий.`]}),`
`,c.jsx(n.p,{children:`Инструмент автоматически сканирует директорию пакетов, асинхронно сверяет текущие версии с публичным реестром npm и безопасно публикует только обновленные модули.`}),`
`,c.jsx(n.h2,{id:`преимущества-автоматизации`,children:`Преимущества автоматизации`}),`
`,c.jsx(n.h3,{id:`1-автоматический-дифференциальный-анализ-реестра-npm`,children:`1. Автоматический дифференциальный анализ реестра npm`}),`
`,c.jsxs(n.p,{children:[`Перед публикацией команда `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` выполняет сетевой запрос `,c.jsx(n.code,{children:`npm view <package> version`}),` для каждого пакета. Публикуются исключительно те пакеты, локальная версия которых новее версии в реестре npm, либо пакеты, которые публикуются впервые.`]}),`
`,c.jsx(n.h3,{id:`2-защита-от-конфликтов-и-ошибок-zero-conflicts`,children:`2. Защита от конфликтов и ошибок (Zero Conflicts)`}),`
`,c.jsxs(n.p,{children:[`Утилита предотвращает возникновение ошибок `,c.jsx(n.code,{children:`E403`}),` / `,c.jsx(n.code,{children:`E409`}),` (Cannot publish over existing version), полностью исключая попытки повторной публикации неизмененных пакетов.`]}),`
`,c.jsx(n.h3,{id:`3-автоматическая-изоляция-приватных-и-служебных-пакетов`,children:`3. Автоматическая изоляция приватных и служебных пакетов`}),`
`,c.jsxs(n.p,{children:[`Оркестратор автоматически игнорирует приватные пакеты (`,c.jsx(n.code,{children:`"private": true`}),`) и пакеты со специальным флагом `,c.jsx(n.code,{children:`"ui-no-publish": true`}),`.`]}),`
`,c.jsx(n.h2,{id:`пошаговое-руководство-что-нужно-делать`,children:`Пошаговое руководство (Что нужно делать)`}),`
`,c.jsx(n.h3,{id:`шаг-1-настройте-конфигурацию-packagejson`,children:`Шаг 1. Настройте конфигурацию package.json`}),`
`,c.jsxs(n.p,{children:[`В файле `,c.jsx(n.code,{children:`package.json`}),` пакета убедитесь, что имя пакета, версия и скрипт публикации настроены корректно:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-json`,children:`{
  "name": "@dxtmisha/example-package",
  "version": "1.0.1",
  "scripts": {
    "publish-to-npm": "npm publish --access public"
  }
}
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-обновите-версию-пакета-bump-version`,children:`Шаг 2. Обновите версию пакета (Bump Version)`}),`
`,c.jsxs(n.p,{children:[`Когда изменения в коде готовы к релизу, увеличьте номер версии в `,c.jsx(n.code,{children:`package.json`}),` нужного пакета (например, с `,c.jsx(n.code,{children:`1.0.0`}),` до `,c.jsx(n.code,{children:`1.0.1`}),`).`]}),`
`,c.jsx(n.h3,{id:`шаг-3-запустите-команду-публикации`,children:`Шаг 3. Запустите команду публикации`}),`
`,c.jsxs(n.p,{children:[`Выполните команду `,c.jsx(n.code,{children:`dxt-build-publish-packages`}),` в терминале из корня монорепозитория:`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-bash`,children:`npx dxt-build-publish-packages
`})}),`
`,c.jsx(n.p,{children:`Скрипт выполнит аудит реестра npm и опубликует обновленные пакеты:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages changed: 1
`})}),`
`,c.jsx(n.p,{children:`Если все пакеты в монорепозитории уже соответствуют версиям в npm, публикация не будет производиться:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-text`,children:`Publish packages(14)...
Publish packages - no changes
`})}),`
`,c.jsx(n.h2,{id:`конфигурационные-флаги-packagejson`,children:`Конфигурационные флаги package.json`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`ui-no-publish`}),` (boolean)`]}),`: Если установлено в `,c.jsx(n.code,{children:`true`}),`, пакет будет полностью исключен из процесса публикации, даже если его версия отличается от реестра.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`private`}),` (boolean)`]}),`: Приватные пакеты автоматически пропускаются публикатором.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`publish-to-npm`}),` (script)`]}),`: Если в секции `,c.jsx(n.code,{children:`scripts`}),` определена команда `,c.jsx(n.code,{children:`publish-to-npm`}),`, оркестратор выполнит `,c.jsx(n.code,{children:`npm run publish-to-npm`}),`. В противном случае используется системная команда по умолчанию `,c.jsx(n.code,{children:`npm publish --access public`}),`.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`преимущества-перед-ручной-публикацией`,children:`Преимущества перед ручной публикацией`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Безопасность релиза`}),`: Исключен человеческий фактор и ошибки публикации не тех пакетов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Массовая публикация в один клик`}),`: Возможность выпустить обновление для десятков пакетов одной командой.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с CI/CD`}),`: Идеально подходит для автоматических пайплайнов релизов при слиянии в основную ветку.`]}),`
`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};