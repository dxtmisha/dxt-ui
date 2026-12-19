import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/1. Инициализация плагина`}),`
`,c.jsx(n.h1,{id:`единая-инициализация-плагина-dxtfunctionalplugin`,children:`Единая инициализация плагина (dxtFunctionalPlugin)`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`dxtFunctionalPlugin`}),` — это плагин для Vue 3, который берет на себя всю рутину по централизованной настройке и пакетной инициализации базовых сервисов (`,c.jsx(n.code,{children:`Api`}),`, `,c.jsx(n.code,{children:`Translate`}),`, `,c.jsx(n.code,{children:`Icons`}),`, `,c.jsx(n.code,{children:`Meta`}),`) в вашем приложении.`]}),`
`,c.jsx(n.p,{children:`Вместо того чтобы вручную импортировать каждый сервис и настраивать их по отдельности, вы передаете единый конфигурационный объект при старте приложения.`}),`
`,c.jsx(n.h2,{id:`быстрый-старт-установка`,children:`Быстрый старт (Установка)`}),`
`,c.jsxs(n.p,{children:[`В вашем основном файле конфигурации приложения (`,c.jsx(n.code,{children:`main.ts`}),`), вызовите метод `,c.jsx(n.code,{children:`app.use()`}),`, передав туда плагин и ваши опции. `,c.jsxs(n.strong,{children:[`Обязательно сделайте это до монтирования приложения (`,c.jsx(n.code,{children:`app.mount`}),`).`]})]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// src/main.ts
import { createApp } from 'vue'
import { dxtFunctionalPlugin, type FunctionalPluginOptions } from '@dxtmisha/functional'
import App from './App.vue'
import router from './router'

const app = createApp(App)

// Подготавливаем конфигурацию
const functionalOptions: FunctionalPluginOptions = {
  // Настройка API-клиента (базовый URL)
  api: { urlRoot: 'https://api.example.com' },
  // Суффикс, который будет добавляться ко всем <title> страниц
  metaSuffix: ' | Мое приложение',
  // Передача роутера для работы навигации внутри сервисов
  router,
  // Причины ошибок для центра ошибок
  errorCauses: [
    { code: 'access_denied', message: 'Доступ ограничен' }
  ],
  // Обработчики ошибок
  errorHandlers: [
    {
      group: 'auth',
      handlers: [
        (cause) => console.error('Ошибка авторизации:', cause.message)
      ]
    }
  ]
}

// Подключаем функциональный плагин
app.use(dxtFunctionalPlugin, functionalOptions)

app.mount('#app')
`})}),`
`,c.jsx(n.h2,{id:`что-делает-плагин-под-капотом`,children:`Что делает плагин под капотом?`}),`
`,c.jsxs(n.p,{children:[`При вызове `,c.jsx(n.code,{children:`app.use(dxtFunctionalPlugin)`}),` происходят следующие шаги:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация `,c.jsx(n.code,{children:`Api`})]}),`: Настраивает базовый URL, заголовки по умолчанию и логику перехватов (hook-и) через `,c.jsx(n.code,{children:`Api.setConfig()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация `,c.jsx(n.code,{children:`Translate`})]}),`: Устанавливает конфигурацию для локализации и загрузки текстов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация `,c.jsx(n.code,{children:`Icons`})]}),`: Запускает конфигурацию глобального реестра иконок (SVG).`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Инициализация `,c.jsx(n.code,{children:`Meta`})]}),`: Автоматически прописывает суффикс вкладки браузера (через `,c.jsx(n.code,{children:`useMeta().setSuffix()`}),`), если он был передан.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Интеграция с Vue Router`}),`: Глобально регистрирует объект роутера в памяти библиотеки (`,c.jsx(n.code,{children:`RouterItemRef`}),`), чтобы другие функциональные сервисы имели доступ к навигации даже за пределами компонентов.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Настройка `,c.jsx(n.code,{children:`ErrorCenter`})]}),`: Настраивает предопределенный список причин ошибок (`,c.jsx(n.code,{children:`ErrorCenter.addList`}),`) и регистрирует обработчики (`,c.jsx(n.code,{children:`ErrorCenter.addHandlerList`}),`) в едином хранилище.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Регистрация компонентов в `,c.jsx(n.code,{children:`ComponentStorage`})]}),`: Добавляет переданный массив `,c.jsx(n.code,{children:`components`}),` со свойствами по умолчанию через `,c.jsx(n.code,{children:`ComponentStorage.addList()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsxs(n.strong,{children:[`Запуск `,c.jsx(n.code,{children:`executeUseGlobalInit()`})]}),`: Автоматически триггерит инициализацию абсолютно всех глобальных синглтонов на базе `,c.jsx(n.code,{children:`executeUseGlobal`}),`. Заботиться о ручном вызове больше не нужно!`]}),`
`]}),`
`,c.jsx(n.h2,{id:`конфигурация-сервисов`,children:`Конфигурация сервисов`}),`
`,c.jsxs(n.p,{children:[`В `,c.jsx(n.code,{children:`FunctionalPluginOptions`}),` вы указываете только те сервисы, которые вам действительно необходимы. Например, если в вашем проекте нет переводов (`,c.jsx(n.code,{children:`Translate`}),`), вы просто не передаете соответствующий ключ в опции.`]}),`
`,c.jsx(n.h3,{id:`пример-расширенной-настройки-api`,children:`Пример расширенной настройки Api:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const options: FunctionalPluginOptions = {
  api: {
    urlRoot: 'https://api.my-crm.com',
    headers: {
      'Content-Type': 'application/json'
    },
    // Хук, вызываемый ПЕРЕД каждым запросом (например, для добавления токена)
    preparation: async (fetchObj) => {
      fetchObj.request.headers['Authorization'] = \`Bearer \${myToken}\`
    },
    // Хук, вызываемый ПОСЛЕ каждого запроса (обработка глобальных ошибок)
    end: async (response, fetchObj) => {
      if (response.status === 401) {
        // разлогинить пользователя
      }
      return undefined
    }
  }
}
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};