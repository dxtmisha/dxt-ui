import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{i as t,r as n,t as r}from"./jsx-runtime-B6aeNsAZ.js";import{f as i,s as a}from"./blocks-CmC3vHw6.js";function o(e){let n={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...t(),...e.components};return c.jsxs(c.Fragment,{children:[c.jsx(a,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenter - Управление ошибками`}),`
`,c.jsx(n.h1,{id:`класс-errorcenter`,children:`Класс ErrorCenter`}),`
`,c.jsxs(n.p,{children:[c.jsx(n.code,{children:`ErrorCenter`}),` — это центральный инструмент для управления всеми ошибками в приложении. Он позволяет в одном месте регистрировать возможные причины ошибок, настраивать реакцию на них (например, показ уведомлений) и вызывать их из любой части кода.`]}),`
`,c.jsxs(n.p,{children:[`Статический фасад использует `,c.jsx(n.code,{children:`ServerStorage`}),` и повторно возвращает один `,c.jsx(n.code,{children:`ErrorCenterInstance`}),` в пределах SSR-запроса. В браузере и в Node.js вне запроса используется хранилище текущей среды в памяти.`]}),`
`,c.jsx(n.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(n.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Объединяет входные данные причины с найденной записью из реестра активного экземпляра с учётом приоритета.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Запускает процесс обработки. Ищет данные в реестре, объединяет их и вызывает нужные функции обратного вызова.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Проверяет, зарегистрирована ли ошибка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Возвращает данные ошибки из реестра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getHandler(): ErrorCenterHandler`}),` — Возвращает диспетчер обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`getItem(): ErrorCenterInstance`}),` — Возвращает экземпляр для текущего контекста хранилища.`]}),`
`]}),`
`,c.jsx(n.h3,{id:`конфигурация-и-жизненный-цикл`,children:`Конфигурация и жизненный цикл`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Добавляет одну причину ошибки.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Добавляет список ошибок (массовая регистрация).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Регистрирует обратный вызов для всех ошибок текущего экземпляра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Регистрирует реакцию на группу ошибок.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Пакетная регистрация нескольких обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Удаляет причину ошибки из реестра.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Удаляет обработчик или группу обработчиков.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Удаляет глобальный обратный вызов.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`reset(): void`}),` — Сбрасывает зарегистрированные обработчики и глобальные обратные вызовы.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(n.h4,{id:`errorcentergroup`,children:c.jsx(n.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(n.p,{children:[`Имя группы (например, 'api', 'auth') или `,c.jsx(n.code,{children:`undefined`}),` для общего обработчика.`]}),`
`,c.jsx(n.h4,{id:`errorcentercauseitem`,children:c.jsx(n.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(n.p,{children:[`Объект, описывающий ошибку: `,c.jsx(n.code,{children:`group`}),`, `,c.jsx(n.code,{children:`code`}),` (обязательно), `,c.jsx(n.code,{children:`priority`}),`, `,c.jsx(n.code,{children:`label`}),`, `,c.jsx(n.code,{children:`message`}),`, `,c.jsx(n.code,{children:`details`}),`.`]}),`
`,c.jsx(n.h2,{id:`руководство-по-работе`,children:`Руководство по работе`}),`
`,c.jsx(n.h3,{id:`шаг-1-регистрация-registry`,children:`Шаг 1: Регистрация (Registry)`}),`
`,c.jsx(n.p,{children:`Составьте словарь ошибок, чтобы хранить тексты отдельно от кода.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Ошибка входа',
  message: 'Неверный пароль.'
})
`})}),`
`,c.jsx(n.h3,{id:`шаг-2-подписка-handlers`,children:`Шаг 2: Подписка (Handlers)`}),`
`,c.jsx(n.p,{children:`Укажите, как приложение должно реагировать на группу ошибок.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(n.h3,{id:`шаг-3-вызов-execution`,children:`Шаг 3: Вызов (Execution)`}),`
`,c.jsx(n.p,{children:`Вызовите ошибку по её коду и группе.`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(n.h2,{id:`стандартные-причины-ошибок`,children:`Стандартные причины ошибок`}),`
`,c.jsx(n.p,{children:`Класс уже содержит готовые описания для частых ситуаций.`}),`
`,c.jsxs(n.h4,{id:`группа-api-api`,children:[`Группа API (`,c.jsx(n.code,{children:`api`}),`)`]}),`
`,c.jsx(n.p,{children:`Используется для ошибок сетевых запросов.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`forbidden`}),` — Доступ запрещен (403).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`notFound`}),` — Ресурс не найден (404).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`offline`}),` — Нет интернет-соединения.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`server`}),` — Внутренняя ошибка сервера (500).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`timeout`}),` — Тайм-аут запроса.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unauthorized`}),` — Ошибка авторизации (401).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`unknown`}),` — Неизвестная ошибка.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`cacheClear`}),`, `,c.jsx(n.strong,{children:`cacheGet`}),`, `,c.jsx(n.strong,{children:`cacheRemove`}),`, `,c.jsx(n.strong,{children:`cacheSet`}),` — Ошибки при работе с кэшем.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`группа-intl-intl`,children:[`Группа Intl (`,c.jsx(n.code,{children:`intl`}),`)`]}),`
`,c.jsx(n.p,{children:`Ошибки при форматировании данных (даты, числа и т.д.).`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`datetime`}),`, `,c.jsx(n.strong,{children:`display`}),`, `,c.jsx(n.strong,{children:`number`}),`, `,c.jsx(n.strong,{children:`plural`}),`, `,c.jsx(n.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`invalid`}),` — Невалидная дата или неверный формат.`]}),`
`]}),`
`,c.jsxs(n.h4,{id:`группа-storage-storage`,children:[`Группа Storage (`,c.jsx(n.code,{children:`storage`}),`)`]}),`
`,c.jsx(n.p,{children:`Ошибки при работе с локальным или серверным хранилищем.`}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`context`}),` — Отсутствует контекст.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`error`}),` — Общий сбой записи/чтения.`]}),`
`]}),`
`,c.jsx(n.h4,{id:`прочие-группы`,children:`Прочие группы`}),`
`,c.jsxs(n.p,{children:[`Для данных групп предусмотрен универсальный код ошибки `,c.jsx(n.code,{children:`error`}),`. Вызов осуществляется через `,c.jsx(n.code,{children:`ErrorCenter.on({ group: 'название_группы', code: 'error' })`}),`.`]}),`
`,c.jsxs(n.ul,{children:[`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`broadcast`}),` — Ошибки при обмене данными между вкладками браузера.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`hydration`}),` — Ошибка при синхронизации данных между сервером и клиентом.`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`share`}),` — Ошибка при попытке поделиться контентом (Sharing API).`]}),`
`,c.jsxs(n.li,{children:[c.jsx(n.strong,{children:`transformation`}),` — Ошибка при преобразовании или парсинге данных.`]}),`
`]}),`
`,c.jsx(n.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(n.h3,{id:`интеграция-с-системой-уведомлений`,children:`Интеграция с системой уведомлений`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

// Настраиваем один раз при старте приложения
ErrorCenter.addHandler('api', (cause) => {
  Toast.show(cause.label || 'Ошибка', cause.message);
});

// Используем в любом сервисе
async function loadData() {
  try {
    const data = await fetch('/api');
  } catch (e) {
    ErrorCenter.on({ group: 'api', code: 'server', details: e });
  }
}
`})}),`
`,c.jsx(n.h3,{id:`работа-с-кастомными-группами`,children:`Работа с кастомными группами`}),`
`,c.jsx(n.pre,{children:c.jsx(n.code,{className:`language-typescript`,children:`// Регистрация на лету
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'Файл слишком велик',
  message: 'Максимум 5МБ'
});
`})})]})}function s(e={}){let{wrapper:n}={...t(),...e.components};return n?c.jsx(n,{...e,children:c.jsx(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),n(),i()})))()}l();export{s as default};