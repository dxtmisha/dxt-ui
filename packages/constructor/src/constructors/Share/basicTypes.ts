/** Social network that can receive a link / Социальная сеть, в которую можно отправить ссылку */
export type ShareNetwork = 'email'
  | 'facebook'
  | 'linkedin'
  | 'telegram'
  | 'vk'
  | 'whatsapp'
  | 'x'

/** Component map for including the Share component / Карта компонентов для подключения компонента Share */
export type ShareComponentInclude = {
  /** Share component configuration / Конфигурация компонента Share */
  share?: object
}
