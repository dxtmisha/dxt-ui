// ai-none

/**
 * Stores a form field as an own property without changing the record prototype.
 *
 * Сохраняет поле формы как собственное свойство объекта без изменения его прототипа.
 * @param record form values, validation data or errors / значения, данные валидации или ошибки формы
 * @param name field name / имя поля
 * @param value field value / значение поля
 */
export function setFormRecordValue<T>(
  record: Record<string, T>,
  name: string,
  value: NoInfer<T>
): void {
  if (name === '__proto__') {
    Object.defineProperty(record, name, {
      value,
      enumerable: true,
      writable: true,
      configurable: true
    })
  } else {
    record[name] = value
  }
}
