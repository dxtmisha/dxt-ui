import fs from 'node:fs/promises'
import path from 'node:path'
import type {
  CmsEmailNormalizedMessage,
  CmsNotificationResult,
  CmsSmsNormalizedMessage
} from '@dxtmisha/cms-api'

/** Monotonic sequence counter preventing filename collisions within the same millisecond / Монотонный счётчик для исключения коллизий имён файлов в пределах одной миллисекунды */
let notificationWriteSequence = 0

/** Safe filename characters regex / Регулярное выражение для недопустимых символов в имени файла */
const REGEXP_UNSAFE_SEGMENT = /[^a-zA-Z0-9_-]+/g

/**
 * Formats a safe, collision-free Markdown filename inside the target notification directory.
 *
 * Формирует безопасное уникальное имя Markdown-файла в целевой директории уведомлений.
 * @param channel Notification channel label / Название канала уведомления
 * @param group Optional logical notification group / Необязательная логическая группа уведомления
 * @returns Generated Markdown file name / Сгенерированное имя Markdown-файла
 */
function createNotificationFileName(
  channel: 'email' | 'sms',
  group?: string
): string {
  notificationWriteSequence += 1

  const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
  const safeGroup = (group || channel)
    .replace(REGEXP_UNSAFE_SEGMENT, '-')
    .replace(/^-+|-+$/g, '') || channel
  const randomSuffix = Math.random().toString(36).slice(2, 8)

  return `${timestamp}-${safeGroup}-${notificationWriteSequence}-${randomSuffix}.md`
}

/**
 * Resolves a filename strictly contained inside the given root directory.
 *
 * Вычисляет путь к файлу, гарантированно расположенному внутри указанной корневой директории.
 * @param directory Target root directory / Целевая корневая директория
 * @param fileName Generated file name / Имя файла
 * @returns Safe absolute file path / Безопасный абсолютный путь к файлу
 */
function resolveSafeFilePath(
  directory: string,
  fileName: string
): string {
  const rootDirectory = path.resolve(directory)
  const resolvedPath = path.resolve(rootDirectory, fileName)
  const relativePath = path.relative(rootDirectory, resolvedPath)

  if (
    relativePath.length === 0
    || relativePath === '..'
    || relativePath.startsWith(`..${path.sep}`)
    || path.isAbsolute(relativePath)
  ) {
    throw new Error('Resolved notification file path escapes the configured root directory.')
  }

  return resolvedPath
}

/**
 * Wraps content in a fenced Markdown code block using a fence longer than any backtick sequence in the payload.
 *
 * Оборачивает содержимое в блок кода Markdown с длиной ограничителя больше любой последовательности обратных кавычек внутри текста.
 * @param language Code block language tag / Язык блока кода
 * @param content Raw text content / Исходное содержимое
 * @returns Fenced Markdown code block / Оформленный блок кода Markdown
 */
function formatCodeBlock(language: string, content: string): string {
  const matches = content.match(/`+/g)
  const maxRun = matches ? Math.max(...matches.map(match => match.length)) : 0
  const fence = '`'.repeat(Math.max(3, maxRun + 1))

  return `${fence}${language}\n${content}\n${fence}`
}

/**
 * Formats shared Markdown metadata header lines for email and SMS notifications.
 *
 * Формирует общие строки заголовка метаданных Markdown для email- и SMS-уведомлений.
 * @param title Document heading / Заголовок документа
 * @param channel Notification channel label / Название канала уведомления
 * @param message Normalized notification payload / Нормализованные данные уведомления
 * @param createdAt ISO creation timestamp / Временная метка создания в формате ISO
 * @returns Markdown header lines / Строки заголовка Markdown
 */
function createNotificationHeaderLines(
  title: string,
  channel: 'email' | 'sms',
  message: {
    to: readonly string[]
    from?: string
    group?: string
    metadata?: Record<string, unknown>
  },
  createdAt: string
): string[] {
  const headerLines = [
    `# ${title}`,
    '',
    `- **Channel:** ${channel}`,
    `- **Created:** ${createdAt}`,
    `- **To:** ${message.to.join(', ')}`
  ]

  if (message.from) {
    headerLines.push(`- **From:** ${message.from}`)
  }

  if (message.group) {
    headerLines.push(`- **Group:** ${message.group}`)
  }

  if (message.metadata && Object.keys(message.metadata).length > 0) {
    headerLines.push(`- **Metadata:** \`${JSON.stringify(message.metadata)}\``)
  }

  return headerLines
}

/**
 * Formats an email notification as a readable Markdown document.
 *
 * Форматирует email-уведомление в читаемый Markdown-документ.
 * @param message Normalized email message / Нормализованное email-сообщение
 * @param createdAt ISO creation timestamp / Временная метка создания в формате ISO
 * @returns Markdown document string / Строка Markdown-документа
 */
function formatEmailMarkdown(
  message: CmsEmailNormalizedMessage,
  createdAt: string
): string {
  const headerLines = createNotificationHeaderLines(message.subject, 'email', message, createdAt)

  if (message.cc && message.cc.length > 0) {
    headerLines.push(`- **CC:** ${message.cc.join(', ')}`)
  }

  if (message.bcc && message.bcc.length > 0) {
    headerLines.push(`- **BCC:** ${message.bcc.join(', ')}`)
  }

  if (message.replyTo) {
    headerLines.push(`- **Reply-To:** ${message.replyTo}`)
  }

  if (message.attachments && message.attachments.length > 0) {
    headerLines.push(`- **Attachments:** ${message.attachments.map(item => item.filename).join(', ')}`)
  }

  const sections = [headerLines.join('\n')]

  if (message.text) {
    sections.push(`## Text\n\n${message.text}`)
  }

  if (message.html) {
    sections.push(`## HTML\n\n${formatCodeBlock('html', message.html)}`)
  }

  return `${sections.join('\n\n')}\n`
}

/**
 * Formats an SMS notification as a readable Markdown document.
 *
 * Форматирует SMS-уведомление в читаемый Markdown-документ.
 * @param message Normalized SMS message / Нормализованное SMS-сообщение
 * @param createdAt ISO creation timestamp / Временная метка создания в формате ISO
 * @returns Markdown document string / Строка Markdown-документа
 */
function formatSmsMarkdown(
  message: CmsSmsNormalizedMessage,
  createdAt: string
): string {
  const headerLines = createNotificationHeaderLines('SMS', 'sms', message, createdAt)

  return `${headerLines.join('\n')}\n\n## Text\n\n${message.text}\n`
}

/**
 * Validates and normalizes the target directory path for local Markdown notifications.
 *
 * Проверяет и нормализует путь к директории для сохранения локальных Markdown-уведомлений.
 * @param directory Raw target directory path / Исходный путь к директории
 * @returns Trimmed non-empty directory path / Очищенный непустой путь к директории
 */
function normalizeOutputDirectory(directory: string): string {
  const trimmed = directory.trim()
  if (trimmed.length === 0) {
    throw new Error('Notification output directory must be a non-empty path.')
  }

  return trimmed
}

/**
 * Persists a Markdown notification document to disk and returns a normalized `CmsNotificationResult`.
 *
 * Сохраняет Markdown-документ уведомления на диск и возвращает нормализованный `CmsNotificationResult`.
 * @param directory Target directory path / Путь к целевой директории
 * @param channel Notification channel label / Название канала уведомления
 * @param group Optional logical notification group / Необязательная логическая группа уведомления
 * @param content Rendered Markdown content / Сформированное содержимое Markdown
 * @returns Delivery result with generated file metadata / Результат доставки с метаданными файла
 */
async function writeMarkdownFile(
  directory: string,
  channel: 'email' | 'sms',
  group: string | undefined,
  content: string
): Promise<CmsNotificationResult> {
  const fileName = createNotificationFileName(channel, group)
  const filePath = resolveSafeFilePath(directory, fileName)

  await fs.mkdir(path.dirname(filePath), { recursive: true })
  await fs.writeFile(filePath, content, 'utf8')

  return {
    sent: true,
    id: fileName,
    provider: 'local-markdown',
    metadata: { filePath }
  }
}

/**
 * Creates a local email sender that saves outgoing email messages as `.md` files in the target directory.
 *
 * Создаёт локальный обработчик email, сохраняющий исходящие письма в виде `.md`-файлов в указанной директории.
 * @param directory Output directory for saved email Markdown files / Директория для сохранения `.md`-файлов писем
 * @returns Email delivery listener / Обработчик отправки email
 */
export function createEmailMarkdownSender(
  directory: string
): (message: CmsEmailNormalizedMessage) => Promise<CmsNotificationResult> {
  const outputDirectory = normalizeOutputDirectory(directory)

  return async (message: CmsEmailNormalizedMessage): Promise<CmsNotificationResult> => {
    const content = formatEmailMarkdown(message, new Date().toISOString())

    return await writeMarkdownFile(outputDirectory, 'email', message.group, content)
  }
}

/**
 * Creates a local SMS sender that saves outgoing SMS messages as `.md` files in the target directory.
 *
 * Создаёт локальный обработчик SMS, сохраняющий исходящие сообщения в виде `.md`-файлов в указанной директории.
 * @param directory Output directory for saved SMS Markdown files / Директория для сохранения `.md`-файлов SMS
 * @returns SMS delivery listener / Обработчик отправки SMS
 */
export function createSmsMarkdownSender(
  directory: string
): (message: CmsSmsNormalizedMessage) => Promise<CmsNotificationResult> {
  const outputDirectory = normalizeOutputDirectory(directory)

  return async (message: CmsSmsNormalizedMessage): Promise<CmsNotificationResult> => {
    const content = formatSmsMarkdown(message, new Date().toISOString())

    return await writeMarkdownFile(outputDirectory, 'sms', message.group, content)
  }
}
