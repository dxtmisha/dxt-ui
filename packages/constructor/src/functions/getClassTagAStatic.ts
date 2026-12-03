/**
 * Generates CSS class for tag 'a' without any static styles.
 *
 * Генерирует CSS класс для тега 'a' без каких-либо статических стилей.
 * @param design design system prefix / префикс дизайн-системы
 * @returns CSS class string / строка CSS класса
 */
export const getClassTagAStatic = (design: string): string => `${design}-a--static`
