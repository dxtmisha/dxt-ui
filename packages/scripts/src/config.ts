/** File location of the design system configuration/ Файл расположения конфигурации дизайн-системы */
export const UI_CONFIG_FILE = 'design.config.json'

/** Project name and constructor configuration/ Название проекта и конфигурация конструктора */
export const UI_PROJECT_NAME = '@dxtmisha'
/** Constructor package name/ Название пакета конструктора */
export const UI_PROJECT_CONSTRUCTOR_NAME = 'constructor'
/** Full constructor package name/ Полное название пакета конструктора */
export const UI_PROJECT_CONSTRUCTOR_FULL_NAME = `${UI_PROJECT_NAME}/${UI_PROJECT_CONSTRUCTOR_NAME}`

/** Node modules directory/ Директория node_modules */
export const UI_MODULES = 'node_modules'

/** Name of the base token/ Название базового токена */
export const UI_KEY_CONSTRUCTOR = 'd'
/** Special key for properties with variable values/ Особый ключ для свойства с переменными значениями */
export const UI_KEY_CUSTOM = 'custom'

/** An indicator that this file should not be exported/ Признак того, что не нужно экспортировать этот файл */
export const UI_FLAG_NOT_EXPORT = /\/\/ *export:none/

/** An indicator that this file should not be processed by AI / Признак того, что не нужно обрабатывать этот файл ИИ */
export const UI_FLAG_AI_NONE = /\/\/\s*ai-none/

/** Folder where all the code is stored/ Папка, где хранится весь код */
export const UI_DIR_IN = 'src'
/** AI folder name / Название папки AI */
export const UI_DIR_AI = 'ai'
/** Screenshot folder name for AI / Название папки со снимками экрана для AI */
export const UI_DIR_AI_PROMPT_SCREENSHOT = 'ai-screenshot'
/** AI types directory name in root / Название директории типов AI в корне */
export const UI_DIR_AI_TYPES = 'ai-packages-types'
/** AI types list directory name / Название директории со списком типов AI */
export const UI_DIR_AI_TYPES_LIST = 'ai-types-list'
/** AI types temporary directory name / Название временной директории типов AI */
export const UI_DIR_AI_TYPES_TEMPORARY = 'ai-types-temp'
/** Resources directory name / Название директории ресурсов */
export const UI_DIR_RESOURCES = 'resources'
/** Components directory name/ Название директории компонентов */
export const UI_DIR_COMPONENTS = 'components'
/** Constructors directory name/ Название директории конструкторов */
export const UI_DIR_CONSTRUCTOR = 'constructors'
/** Structure directory name/ Название директории структуры */
export const UI_DIR_STRUCTURE = 'structure'
/** Wiki directory name / Название директории wiki */
export const UI_DIR_WIKI = 'wiki'
/** Temporary directory name / Название временной директории */
export const UI_DIR_TEMPORARY = 'temporary'
/** Distribution directory name / Название директории сборки */
export const UI_DIR_DIST = 'dist'
/** Temporary distribution directory name / Название временной директории сборки */
export const UI_DIR_DIST_TEMPORARY = 'dist-temporary'
/** Prompt directory name / Название директории промптов */
export const UI_DIR_PROMPT = 'prompt'
/** AI prompts directory name / Название директории промптов AI */
export const UI_DIR_AI_PROMPTS = 'ai-prompts'
/** Packages directory name / Название директории пакетов */
export const UI_DIR_PACKAGES = 'packages'

/** List of directories for AI wiki / Список директорий для AI wiki */
export const UI_DIRS_AI_WIKI = [UI_DIR_IN, UI_DIR_WIKI, UI_DIR_AI]
/** Name of the path to tokens/ Название пути к токенам */
export const UI_DIRS_TOKENS = [UI_DIR_IN, 'media']
/** Directory containing the list of icons/ Директория со списком иконок */
export const UI_DIRS_ICONS = [...UI_DIRS_TOKENS, 'icons']
/** Directory with the list of components/ Директория со списком компонентов */
export const UI_DIRS_COMPONENTS = [UI_DIR_IN, UI_DIR_COMPONENTS]
/** Directory with the list of constructors/ Директория со списком конструкторов */
export const UI_DIRS_CONSTRUCTOR = [UI_DIR_IN, UI_DIR_CONSTRUCTOR]
/** Name of the path to styles/ Название пути к стилям */
export const UI_DIRS_STYLES = [UI_DIR_IN, 'styles']
/** Directory for storing generated files for working with libraries/ Директория для хранения сгенерируемых файлов для работы с библиотеками */
export const UI_DIRS_LIBRARY = [UI_DIR_IN, 'library']

/** Directory for storing component structure descriptions/ Директория для хранения описания структуры компонентов */
export const UI_DIRS_WIKI = [UI_DIR_IN, UI_DIR_WIKI]

/** File with the list of exportable data/ Файл со списком экспортируемых данных */
export const UI_DIRS_FILE_EXPORT = [UI_DIR_IN, 'library.ts']
/** File with the list of exportable data for sub-library without components / Файл со списком экспортируемых данных для подбиблиотеки без компонентов */
export const UI_DIRS_FILE_EXPORT_SUB = [...UI_DIRS_LIBRARY, '_library.ts']

/** List of directories available for export/ Список директорий, доступных для экспорта */
export const UI_DIRS_LIST_EXPORT = [
  'classes',
  'composables',
  'functions',
  'global',
  'types',
  'components'
]

/** Gitignore file name / Название файла .gitignore */
export const UI_FILE_GITIGNORE = '.gitignore'
/** Package.json file name/ Название файла package.json */
export const UI_FILE_PACKAGE = 'package.json'
/** Name of the main file with tokens/ Название главного файла с токенами */
export const UI_FILE_PROPERTY = 'properties.json'

/** AI agents instruction file name / Название файла инструкций для агентов AI */
export const UI_FILE_AI_AGENTS = 'AGENTS.md'

/** AI prompt description file name / Название файла с описанием промпта AI */
export const UI_FILE_AI_PROMPT_DESCRIPTION = 'ai-description.md'
/** AI prompt info file name / Название файла с информацией промпта AI */
export const UI_FILE_AI_PROMPT_INFO = 'ai-doc.md'
/** AI prompt instruction file name / Название файла с инструкцией промпта AI */
export const UI_FILE_AI_PROMPT_INSTRUCTION = 'ai-instruction.md'
/** AI user role file name / Название файла с ролью пользователя AI */
export const UI_FILE_AI_ROLE = 'ai-role.md'
/** AI prompt result file name / Название файла с результатом промпта AI */
export const UI_FILE_AI_PROMPT_PROMPT = 'ai-prompt.md'
/** AI prompt types file name / Название файла с типами промпта AI */
export const UI_FILE_AI_PROMPT_TYPES = 'ai-types.md'
/** AI prompt developer file name / Название файла для разработчика AI */
export const UI_FILE_AI_PROMPT_DEVELOPER = 'ai-developer.md'
/** AI prompt screenshot description JSON file name / Название файла с описанием скриншотов AI */
export const UI_FILE_AI_PROMPT_SCREENSHOT_JSON = 'screenshot.json'
/** AI prompt screenshot code file name / Название файла с HTML кодом скриншота AI */
export const UI_FILE_AI_PROMPT_SCREENSHOT_CODE = 'screenshot-code.html'
/** AI prompt screenshot gzipped code file name / Название сжатого файла с HTML кодом скриншота AI */
export const UI_FILE_AI_PROMPT_SCREENSHOT_CODE_GZ = `${UI_FILE_AI_PROMPT_SCREENSHOT_CODE}.gz`
/** AI prompt screenshot styles file name / Название файла со стилями скриншота AI */
export const UI_FILE_AI_PROMPT_SCREENSHOT_STYLES = 'screenshot-styles.css'
/** AI prompt screenshot gzipped styles file name / Название сжатого файла со стилями скриншота AI */
export const UI_FILE_AI_PROMPT_SCREENSHOT_STYLES_GZ = `${UI_FILE_AI_PROMPT_SCREENSHOT_STYLES}.gz`

/** File name for storing the list of flags/ Название файла для хранения списка флагов */
export const UI_FILE_NAME_FLAGS = 'flags'

/** File name for storing media data and icons/ Название файла для хранения медиа-данных и иконок */
export const UI_FILE_NAME_MEDIA = 'media'

/** File name for the list of component descriptions/ Название файла для список описаний компонентов */
export const UI_FILE_NAME_DESIGN = 'design'
export const UI_FILE_NAME_PLUGIN = 'plugin'
export const UI_FILE_NAME_STYLE = 'style'

/** File name for the list of component descriptions for the wiki/ Название файла для список описаний компонентов для wiki */
export const UI_FILE_NAME_WIKI = 'wiki'

/** Vite configuration file name / Название файла конфигурации Vite */
export const UI_FILE_NAME_VITE = 'vite.config.ts'

/** Vite workers configuration file name / Название файла конфигурации Vite workers */
export const UI_FILE_NAME_VITE_WORKERS = 'vite-workers.config.ts'

/** Index file name / Название файла index */
export const UI_FILE_INDEX = 'index.ts'

/** AI types file name / Название файла с типами AI */
export const UI_FILE_AI_TYPES = 'ai-types.md'
/** AI description file name / Название файла с описанием AI */
export const UI_FILE_AI_DESCRIPTION = 'ai-description.md'
/** AI MCP resources file name / Название файла с ресурсами MCP AI */
export const UI_FILE_AI_MCP = 'ai-mcp-resources.json'
/** AI MCP all resources file name / Название файла со всеми ресурсами MCP AI */
export const UI_FILE_AI_MCP_ALL = 'ai-mcp-all-resources.json'
/** AI MCP all resources TypeScript file name / Название TypeScript файла со всеми ресурсами MCP AI */
export const UI_FILE_AI_MCP_ALL_TS = 'ai-mcp-all-resources.ts'
/** Style SCSS file name / Название файла стилей SCSS */
export const UI_FILE_STYLE_SCSS = 'style.scss'
/** UI properties SCSS file name / Название файла свойств UI в SCSS */
export const UI_FILE_STYLE_PROPERTIES = 'ui-properties.scss'

/** SCSS file extension/ Расширение файлов SCSS */
export const UI_EXTENSION_STYLE = 'scss'

/** File name with class names for the component structure/ Название файла с классами для структуры компонента */
export const UI_STRUCTURE_CLASSES = 'classes'

/** List available for addition to props/ Список доступный для добавления в props */
export const UI_PROPERTY_FOR_PROPS: string[] = [
  'disabled',
  'focus',
  'readonly',
  'read-only'
]
