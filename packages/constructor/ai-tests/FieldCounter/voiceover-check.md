# FieldCounter: ручная проверка с VoiceOver

Страница: `http://localhost:5174/component-field-counter`, блок «Accessibility (ARIA Live & Describedby)», поле «Comment» (лимит 50). Браузер: Safari. VoiceOver включается и выключается клавишами Cmd+F5.

| Шаг | Действие | Что должно прозвучать | Результат |
| --- | --- | --- | --- |
| 1 | Очистить поле и поставить в него фокус | Название поля и `0 / 50` как описание | |
| 2 | Набрать 5 символов | Только набранные символы, без объявления счётчика | |
| 3 | Набрать 40-й символ и продолжить до 45 | Начиная с `10 characters remaining`, после паузы: `5 characters remaining` | |
| 4 | Набрать до 49 символов | `1 character remaining` | |
| 5 | Набрать 50-й символ | `Character limit reached` | |
| 6 | Удалить 2 символа | `2 characters remaining` | |
| 7 | Удалить до 39 символов и меньше | Ничего | |

Фразы в шагах 3–6 задаёт демо-страница; без своих текстов компонент говорит `Remaining N characters` и `Character limit exceeded`.
