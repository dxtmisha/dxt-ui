import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,em:`em`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,ol:`ol`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional/3. Управляемые синглтоны`}),`
`,c.jsx(n.h1,{id:`управляемые-синглтоны-executeuse`,children:`Управляемые синглтоны (executeUse)`}),`
`,c.jsxs(n.p,{children:[`Функция `,c.jsx(n.strong,{children:`executeUse`}),` — это продвинутая фабрика для создания управляемых синглтонов в экосистеме `,c.jsx(n.strong,{children:`Vue 3`}),`. Она решает проблему инициализации и переиспользования реактивных состояний, глобальных сервисов (например, мета-тегов) или компонентов, предоставляя гибкий контроль над контекстом выполнения (глобальный, локальный или через `,c.jsx(n.code,{children:`provide/inject`}),`).`]}),`
`,c.jsx(n.h2,{id:`режимы-работы`,children:`Режимы работы`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.strong,{children:`executeUse`}),` поддерживает три режима инициализации (enum `,c.jsx(n.code,{children:`ExecuteUseType`}),`), каждый из которых предназначен для своих архитектурных задач:`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`global`}),` (`,c.jsx(n.code,{children:`executeUseGlobal`}),`) — единственный экземпляр на всё приложение. Удобно для создания сервисов, которые живут вне конкретного компонента.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`provide`}),` (`,c.jsx(n.code,{children:`executeUseProvide`}),`) — разделение состояния через дерево компонентов (`,c.jsx(n.code,{children:`provide`}),`/`,c.jsx(n.code,{children:`inject`}),`). Гарантирует, что дочерние компоненты получат один и тот же экземпляр от ближайшего родителя.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`local`}),` (`,c.jsx(n.code,{children:`executeUseLocal`}),`) — единственный экземпляр в замыкании, изолированный внутри собственного `,c.jsx(n.code,{children:`effectScope`}),`.`]}),`
`]}),`
`,c.jsxs(n.h3,{id:`различия-между-global-и-local`,children:[`Различия между `,c.jsx(n.code,{children:`global`}),` и `,c.jsx(n.code,{children:`local`})]}),`
`,c.jsxs(n.p,{children:[`Главное архитектурное отличие между режимами `,c.jsx(n.code,{children:`global`}),` и `,c.jsx(n.code,{children:`local`}),` заключается во `,c.jsx(n.strong,{children:`времени инициализации`}),` (когда именно создается экземпляр):`]}),`
`,c.jsxs(n.ol,{children:[`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`global`}),` (Отложенная, но массовая инициализация):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Все коллбеки, обернутые в `,c.jsx(n.code,{children:`global`}),`, складываются в глобальный реестр. Они `,c.jsx(n.strong,{children:`сразу же выполняются все вместе`}),`, когда в точке входа приложения (например, в `,c.jsx(n.code,{children:`main.ts`}),` или при SSR) вызывается функция `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сценарий использования:`}),` Критически важные сервисы (Настройки, Мета-теги, Переводы, Пользовательские сессии), которые должны быть полностью готовы к работе `,c.jsx(n.em,{children:`до`}),` первой отрисовки компонента или должны централизованно пересоздаваться при сбросе приложения.`]}),`
`]}),`
`]}),`
`,c.jsxs(n.li,{children:[`
`,c.jsx(n.p,{children:c.jsxs(n.strong,{children:[c.jsx(n.code,{children:`local`}),` (Ленивая инициализация):`]})}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[`Экземпляр создается `,c.jsx(n.strong,{children:`только в момент самого первого вызова`}),` этой функции внутри компонента или другого сервиса. При этом, так как инициализация обернута в глобальный `,c.jsx(n.code,{children:`effectScope`}),`, этот синглтон, так же как и глобальный, будет "жить вечно" и не уничтожится при демонтаже компонента, из которого был вызван.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`Сценарий использования:`}),` Тяжелые или специфические сервисы (например, сложная фильтрация, вебсокет-чат на отдельной странице, аналитика), которые:`,`
`,c.jsxs(n.ul,{children:[`
`,c.jsx(n.li,{children:`Могут вообще не понадобиться во время текущей сессии.`}),`
`,c.jsx(n.li,{children:`Должны инициализироваться ровно тогда, когда пользователь заходит в нужный раздел.`}),`
`]}),`
`]}),`
`]}),`
`]}),`
`]}),`
`,c.jsx(n.h2,{id:`использование-на-примере-глобального-сервиса`,children:`Использование (на примере глобального сервиса)`}),`
`,c.jsx(n.p,{children:`Самый частый сценарий — создание глобального хранилища или сервиса (например, для работы с мета-тегами).`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ref } from 'vue'
import { executeUseGlobal } from '@dxtmisha/functional'

// 1. Определение синглтона
const item = executeUseGlobal(() => {
  const title = ref('Мой заголовок')
  
  const updateTitle = (newTitle: string) => {
    title.value = newTitle
  }

  return { title, updateTitle }
})

// 2. Экспорт composable-функции (по конвенции Vue)
export const useMeta = () => item()
`})}),`
`,c.jsx(n.p,{children:`Внутри любого компонента Vue:`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { useMeta } from './useMeta'

const { title, updateTitle } = useMeta() // title будет общим для всех вызовов
`})}),`
`,c.jsx(n.h2,{id:`использование-provide--inject`,children:`Использование Provide / Inject`}),`
`,c.jsxs(n.p,{children:[`Если нужно, чтобы состояние жило только в рамках конкретного дерева компонентов (например, форма и её внутренние поля), используется `,c.jsx(n.code,{children:`executeUseProvide`}),`.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { executeUseProvide } from '@dxtmisha/functional'

const useFormState = executeUseProvide((initialData: any) => {
  // ... логика инициализации реактивного состояния
  return { /* ... */ }
})
`})}),`
`,c.jsxs(n.p,{children:[`При первом вызове `,c.jsx(n.code,{children:`useFormState(data)`}),` в компоненте-родителе состояние проинициализируется и будет передано вниз (через `,c.jsx(n.code,{children:`provide`}),`). Любой дочерний компонент, вызвав `,c.jsx(n.code,{children:`useFormState()`}),`, получит этот же экземпляр через `,c.jsx(n.code,{children:`inject`}),`.`]}),`
`,c.jsx(n.h2,{id:`управление-экземпляром`,children:`Управление экземпляром`}),`
`,c.jsxs(n.p,{children:[`Функции `,c.jsx(n.code,{children:`executeUse`}),` оборачивают результат вашей фабрики и добавляют специальные методы для управления жизненным циклом (зависит от режима).`]}),`
`,c.jsx(n.h3,{id:`метод-init`,children:`Метод init()`}),`
`,c.jsxs(n.p,{children:[`Метод `,c.jsx(n.code,{children:`init()`}),` — это просто заглушка, которая возвращает сам объект. Она нужна исключительно для того, чтобы в коде компонента можно было явно выделить место первоначального вызова.`]}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const service = useMeta()

// Явное определение точки входа
service.init()
`})}),`
`,c.jsx(n.h3,{id:`сброс-и-переинициализация`,children:`Сброс и переинициализация`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`const service = useMeta()

// Сброс закешированного экземпляра (доступно для local и global).
// При следующем вызове composable будет создан новый экземпляр.
if (service.destroyExecute) {
  service.destroyExecute()
}
`})}),`
`,c.jsxs(n.p,{children:[`Кроме того, для глобальных синглтонов доступна функция `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),`, которая принудительно переинициализирует все зарегистрированные глобальные `,c.jsx(n.code,{children:`callback`}),` методы (может быть полезно при SSR инициализации или полном сбросе приложения).`]}),`
`,c.jsxs(n.p,{children:[`Если в вашем приложении подключен плагин `,c.jsx(n.code,{children:`dxtFunctionalPlugin`}),`, вызывать `,c.jsx(n.code,{children:`executeUseGlobalInit()`}),` вручную при старте приложения `,c.jsx(n.strong,{children:`не нужно`}),` — плагин делает это автоматически под капотом.`]})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};