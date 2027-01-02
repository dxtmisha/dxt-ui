import{n}from"./rolldown-runtime-Dxh6kD9_.js";import{R as t,T as e,f as r,s,z as a}from"./blocks-Cup6idoX.js";function o(n){let t={code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,h4:`h4`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...a(),...n.components};return c.jsxs(c.Fragment,{children:[c.jsx(s,{title:`@dxtmisha/ru/functional-basic/Classes/ErrorCenter - Управление ошибками`}),`
`,c.jsx(t.h1,{id:`класс-errorcenter`,children:`Класс ErrorCenter`}),`
`,c.jsxs(t.p,{children:[c.jsx(t.code,{children:`ErrorCenter`}),` — это центральный инструмент для управления всеми ошибками в приложении. Он позволяет в одном месте регистрировать возможные причины ошибок, настраивать реакцию на них (например, показ уведомлений) и вызывать их из любой части кода.`]}),`
`,c.jsxs(t.p,{children:[`Статический фасад использует `,c.jsx(t.code,{children:`ServerStorage`}),` и повторно возвращает один `,c.jsx(t.code,{children:`ErrorCenterInstance`}),` в пределах SSR-запроса. В браузере и в Node.js вне запроса используется хранилище текущей среды в памяти.`]}),`
`,c.jsx(t.h2,{id:`методы`,children:`Методы`}),`
`,c.jsx(t.h3,{id:`действие`,children:`Действие`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`assign<D = unknown>(cause: ErrorCenterCauseItem<D>): ErrorCenterCauseItem<D>`}),` — Объединяет входные данные причины с найденной записью из реестра активного экземпляра с учётом приоритета.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`on(cause: ErrorCenterCauseItem): void`}),` — Запускает процесс обработки. Ищет данные в реестре, объединяет их и вызывает нужные функции обратного вызова.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`проверка-и-доступ`,children:`Проверка и доступ`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`has(code: string, group?: ErrorCenterGroup): boolean`}),` — Проверяет, зарегистрирована ли ошибка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`get(code: string, group?: ErrorCenterGroup): ErrorCenterCauseItem | undefined`}),` — Возвращает данные ошибки из реестра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getHandler(): ErrorCenterHandler`}),` — Возвращает диспетчер обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`getItem(): ErrorCenterInstance`}),` — Возвращает экземпляр для текущего контекста хранилища.`]}),`
`]}),`
`,c.jsx(t.h3,{id:`конфигурация-и-жизненный-цикл`,children:`Конфигурация и жизненный цикл`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`add(cause: ErrorCenterCauseItem): void`}),` — Добавляет одну причину ошибки.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addList(causes: ErrorCenterCauseList): void`}),` — Добавляет список ошибок (массовая регистрация).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addCallback(callback: ErrorCenterHandlerCallback): void`}),` — Регистрирует обратный вызов для всех ошибок текущего экземпляра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandler(group: ErrorCenterGroup, handler: ErrorCenterHandlerCallback): void`}),` — Регистрирует реакцию на группу ошибок.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`addHandlerList(handlers: ErrorCenterHandlerList): void`}),` — Пакетная регистрация нескольких обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`remove(code: string, group?: ErrorCenterGroup): void`}),` — Удаляет причину ошибки из реестра.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeHandler(group?: ErrorCenterGroup, handler?: ErrorCenterHandlerCallback): void`}),` — Удаляет обработчик или группу обработчиков.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`removeCallback(callback: ErrorCenterHandlerCallback): void`}),` — Удаляет глобальный обратный вызов.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`reset(): void`}),` — Сбрасывает зарегистрированные обработчики и глобальные обратные вызовы.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.code,{children:`setIsConsole(isConsole: ErrorCenterHandlerIsConsole): void`}),` — Устанавливает флаг или функцию фильтрации вывода в консоль.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`типы`,children:`Типы`}),`
`,c.jsx(t.h4,{id:`errorcentergroup`,children:c.jsx(t.code,{children:`ErrorCenterGroup`})}),`
`,c.jsxs(t.p,{children:[`Имя группы (например, 'api', 'auth') или `,c.jsx(t.code,{children:`undefined`}),` для общего обработчика.`]}),`
`,c.jsx(t.h4,{id:`errorcentercauseitem`,children:c.jsx(t.code,{children:`ErrorCenterCauseItem`})}),`
`,c.jsxs(t.p,{children:[`Объект, описывающий ошибку: `,c.jsx(t.code,{children:`group`}),`, `,c.jsx(t.code,{children:`code`}),` (обязательно), `,c.jsx(t.code,{children:`priority`}),`, `,c.jsx(t.code,{children:`label`}),`, `,c.jsx(t.code,{children:`message`}),`, `,c.jsx(t.code,{children:`details`}),`.`]}),`
`,c.jsx(t.h2,{id:`руководство-по-работе`,children:`Руководство по работе`}),`
`,c.jsx(t.h3,{id:`шаг-1-регистрация-registry`,children:`Шаг 1: Регистрация (Registry)`}),`
`,c.jsx(t.p,{children:`Составьте словарь ошибок, чтобы хранить тексты отдельно от кода.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.add({
  group: 'auth',
  code: 'LOGIN_FAILED',
  label: 'Ошибка входа',
  message: 'Неверный пароль.'
})
`})}),`
`,c.jsx(t.h3,{id:`шаг-2-подписка-handlers`,children:`Шаг 2: Подписка (Handlers)`}),`
`,c.jsx(t.p,{children:`Укажите, как приложение должно реагировать на группу ошибок.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.addHandler('auth', (cause) => {
  alert(cause.message);
});
`})}),`
`,c.jsx(t.h3,{id:`шаг-3-вызов-execution`,children:`Шаг 3: Вызов (Execution)`}),`
`,c.jsx(t.p,{children:`Вызовите ошибку по её коду и группе.`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`ErrorCenter.on({ group: 'auth', code: 'LOGIN_FAILED' });
`})}),`
`,c.jsx(t.h2,{id:`стандартные-причины-ошибок`,children:`Стандартные причины ошибок`}),`
`,c.jsx(t.p,{children:`Класс уже содержит готовые описания для частых ситуаций.`}),`
`,c.jsxs(t.h4,{id:`группа-api-api`,children:[`Группа API (`,c.jsx(t.code,{children:`api`}),`)`]}),`
`,c.jsx(t.p,{children:`Используется для ошибок сетевых запросов.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`forbidden`}),` — Доступ запрещен (403).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`notFound`}),` — Ресурс не найден (404).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`offline`}),` — Нет интернет-соединения.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`server`}),` — Внутренняя ошибка сервера (500).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`timeout`}),` — Тайм-аут запроса.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unauthorized`}),` — Ошибка авторизации (401).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`unknown`}),` — Неизвестная ошибка.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`cacheClear`}),`, `,c.jsx(t.strong,{children:`cacheGet`}),`, `,c.jsx(t.strong,{children:`cacheRemove`}),`, `,c.jsx(t.strong,{children:`cacheSet`}),` — Ошибки при работе с кэшем.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`группа-intl-intl`,children:[`Группа Intl (`,c.jsx(t.code,{children:`intl`}),`)`]}),`
`,c.jsx(t.p,{children:`Ошибки при форматировании данных (даты, числа и т.д.).`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`datetime`}),`, `,c.jsx(t.strong,{children:`display`}),`, `,c.jsx(t.strong,{children:`number`}),`, `,c.jsx(t.strong,{children:`plural`}),`, `,c.jsx(t.strong,{children:`relative`}),`.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`invalid`}),` — Невалидная дата или неверный формат.`]}),`
`]}),`
`,c.jsxs(t.h4,{id:`группа-storage-storage`,children:[`Группа Storage (`,c.jsx(t.code,{children:`storage`}),`)`]}),`
`,c.jsx(t.p,{children:`Ошибки при работе с локальным или серверным хранилищем.`}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`context`}),` — Отсутствует контекст.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`error`}),` — Общий сбой записи/чтения.`]}),`
`]}),`
`,c.jsx(t.h4,{id:`прочие-группы`,children:`Прочие группы`}),`
`,c.jsxs(t.p,{children:[`Для данных групп предусмотрен универсальный код ошибки `,c.jsx(t.code,{children:`error`}),`. Вызов осуществляется через `,c.jsx(t.code,{children:`ErrorCenter.on({ group: 'название_группы', code: 'error' })`}),`.`]}),`
`,c.jsxs(t.ul,{children:[`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`broadcast`}),` — Ошибки при обмене данными между вкладками браузера.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`hydration`}),` — Ошибка при синхронизации данных между сервером и клиентом.`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`share`}),` — Ошибка при попытке поделиться контентом (Sharing API).`]}),`
`,c.jsxs(t.li,{children:[c.jsx(t.strong,{children:`transformation`}),` — Ошибка при преобразовании или парсинге данных.`]}),`
`]}),`
`,c.jsx(t.h2,{id:`примеры`,children:`Примеры`}),`
`,c.jsx(t.h3,{id:`интеграция-с-системой-уведомлений`,children:`Интеграция с системой уведомлений`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`import { ErrorCenter } from '@dxtmisha/functional-basic'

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
`,c.jsx(t.h3,{id:`работа-с-кастомными-группами`,children:`Работа с кастомными группами`}),`
`,c.jsx(t.pre,{children:c.jsx(t.code,{className:`language-typescript`,children:`// Регистрация на лету
ErrorCenter.on({
  group: 'upload',
  code: 'SIZE_LIMIT',
  label: 'Файл слишком велик',
  message: 'Максимум 5МБ'
});
`})})]})}function i(n={}){let{wrapper:t}={...a(),...n.components};return t?c.jsx(t,{...n,children:c.jsx(o,{...n})}):o(n)}var c;function l(){return(l=n((()=>{c=e(),t(),r()})))()}l();export{i as default};