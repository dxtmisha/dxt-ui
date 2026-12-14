import { isObjectNotArray, isString } from '@dxtmisha/functional-basic'
import type {
  AiCliContentPart,
  AiCliPromptMessage,
  AiCliPromptSection
} from '../../../types/aiCliTypes'

/** Human-readable display labels for prompt message roles / Человекочитаемые метки ролей сообщений prompt */
const CLI_ROLE_LABELS: Record<AiCliPromptMessage['role'], string> = {
  system: 'System',
  user: 'User',
  assistant: 'Assistant',
  tool: 'Tool'
}

/**
 * Serializes Vercel AI SDK v4 prompt messages into a plain text prompt string for CLI providers.
 *
 * Сериализует массив сообщений prompt Vercel AI SDK v4 в текстовый prompt для CLI-провайдеров.
 */
export class AiCliPrompt {
  /**
   * Converts a `LanguageModelV4Prompt` message array into a formatted prompt string.
   *
   * Преобразует массив сообщений `LanguageModelV4Prompt` в отформатированную строку prompt.
   * @param prompt language model prompt messages / массив сообщений языковой модели
   * @returns serialized prompt text / сериализованный текст prompt
   */
  toText(prompt: readonly AiCliPromptMessage[]): string {
    if (prompt.length === 0) {
      return ''
    }

    const sections: AiCliPromptSection[] = []

    for (const message of prompt) {
      const section = this.toSection(message)

      if (section) {
        sections.push(section)
      }
    }

    return this.formatSections(sections)
  }

  /**
   * Formats collected sections into the final prompt string.
   * Returns raw text when there is only a single `User` section.
   *
   * Форматирует собранные секции в итоговую строку prompt.
   * Возвращает исходный текст, если присутствует только одна секция `User`.
   * @param sections collected prompt sections / собранные секции prompt
   * @returns final prompt text / итоговый текст prompt
   */
  protected formatSections(sections: readonly AiCliPromptSection[]): string {
    if (sections.length === 1 && sections[0]?.role === CLI_ROLE_LABELS.user) {
      return sections[0].text
    }

    return sections
      .map(section => `${section.role}:\n${section.text}`)
      .join('\n\n')
  }

  /**
   * Safely serializes an arbitrary value into JSON, falling back to `String(value)` on circular structures.
   *
   * Безопасно сериализует значение в JSON, возвращая `String(value)` при циклических ссылках.
   * @param value value to serialize / значение для сериализации
   * @returns serialized string / сериализованная строка
   */
  protected stringifySafe(value: unknown): string {
    try {
      const serialized = JSON.stringify(value)

      if (serialized !== undefined) {
        return serialized
      }
    } catch {
      // Fall through to string coercion for circular structures or BigInt values
    }

    try {
      return String(value)
    } catch {
      return '[Unserializable]'
    }
  }

  /**
   * Formats a file content part (raw `URL` or Vercel AI SDK v4 tagged `SharedV4FileData`) into a readable placeholder string.
   *
   * Форматирует файловую часть сообщения (экземпляр `URL` или тегированный `SharedV4FileData` Vercel AI SDK v4) в текстовую заглушку.
   * @param mediaType file MIME type / MIME-тип файла
   * @param data file data or URL / данные файла или URL
   * @param filename optional file name / опциональное имя файла
   * @returns formatted file placeholder / отформатированная заглушка файла
   */
  protected toFileText(
    mediaType: string,
    data: unknown,
    filename?: string
  ): string {
    if (data instanceof URL) {
      return `[File (${mediaType}): ${data.toString()}]`
    }

    if (isObjectNotArray(data)) {
      if (data.type === 'url' && (data.url instanceof URL || isString(data.url))) {
        return `[File (${mediaType}): ${String(data.url)}]`
      }

      if (data.type === 'text' && isString(data.text)) {
        return filename
          ? `[File (${mediaType}): ${filename}]\n${data.text}`
          : data.text
      }
    }

    if (filename) {
      return `[File (${mediaType}): ${filename}]`
    }

    return `[File (${mediaType})]`
  }

  /**
   * Serializes an individual message content part into text.
   *
   * Преобразует отдельную часть содержимого сообщения в текст.
   * @param part message content part / часть содержимого сообщения
   * @returns serialized part text or undefined / сериализованный текст части или undefined
   */
  protected toPartText(part: AiCliContentPart): string | undefined {
    if (part.type === 'text' || part.type === 'reasoning') {
      return part.text
    }

    if (part.type === 'file' || part.type === 'reasoning-file') {
      return this.toFileText(
        part.mediaType,
        part.data,
        'filename' in part ? part.filename : undefined
      )
    }

    if (part.type === 'tool-call') {
      return `[Tool Call (${part.toolName}): ${this.stringifySafe(part.input)}]`
    }

    if (part.type === 'tool-result') {
      return this.stringifySafe(part.output)
    }

    return undefined
  }

  /**
   * Serializes all content parts of a non-system message into a single string.
   *
   * Сериализует все части содержимого несистемного сообщения в единую строку.
   * @param content message content parts / части содержимого сообщения
   * @returns combined text / объединённый текст
   */
  protected toPartsText(content: readonly AiCliContentPart[]): string {
    const parts: string[] = []

    for (const part of content) {
      const partText = this.toPartText(part)

      if (partText && partText.length > 0) {
        parts.push(partText)
      }
    }

    return parts.join('\n')
  }

  /**
   * Maps a prompt message role to its display label.
   *
   * Преобразует роль сообщения в отображаемую метку.
   * @param role message role / роль сообщения
   * @returns display role label / отображаемая метка роли
   */
  protected toRoleLabel(role: AiCliPromptMessage['role']): string {
    return CLI_ROLE_LABELS[role]
  }

  /**
   * Converts a single prompt message into a role/text section, or `undefined` if empty.
   *
   * Преобразует одно сообщение prompt в секцию с ролью и текстом, либо в `undefined`, если оно пустое.
   * @param message prompt message / сообщение prompt
   * @returns formatted section or undefined / отформатированная секция или undefined
   */
  protected toSection(message: AiCliPromptMessage): AiCliPromptSection | undefined {
    if (message.role === 'system') {
      return isString(message.content) && message.content.trim().length > 0
        ? { role: this.toRoleLabel(message.role), text: message.content }
        : undefined
    }

    const combinedText = this.toPartsText(message.content)

    if (combinedText.length === 0) {
      return undefined
    }

    return {
      role: this.toRoleLabel(message.role),
      text: combinedText
    }
  }
}
