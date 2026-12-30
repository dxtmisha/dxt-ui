import type { MapCoordinates, MapPlaceData, MapType, MapZoom } from '@dxtmisha/maps'

/**
 * Update handler of v-model. Vue merges it into an array when the consumer also listens to the same event/
 * Обработчик обновления v-model. Vue объединяет его в массив, если потребитель подписан и на само событие
 */
export type ModelUpdateHandler<Value> = ((value: Value) => void) | ((value: Value) => void)[]

/**
 * Event signatures for model updates/
 * Сигнатуры событий для обновления модели
 */
export type ModelEmits<Value = string> = {
  /** Update value event/ Событие обновления значения */
  'update:value': [value: Value]
  /** Update model value event/ Событие обновления значения модели */
  'update:modelValue': [value: Value]
}

/**
 * Event signatures for model center updates/
 * Сигнатуры событий для обновления центра модели
 */
export type ModelEmitsCenter<Value = MapCoordinates | undefined> = {
  /** Update center event/ Событие обновления центра */
  'update:center': [value: Value]
  /** Update model center event/ Событие обновления центра модели */
  'update:modelCenter': [value: Value]
}

/**
 * Event signatures for model compact updates/
 * Сигнатуры событий для обновления компактности модели
 */
export type ModelEmitsCompact<Value = boolean> = {
  /** Update compact event/ Событие обновления компактности */
  'update:compact': [value: Value]
  /** Update model compact event/ Событие обновления компактности модели */
  'update:modelCompact': [value: Value]
}

/**
 * Event signatures for model coordinates updates/
 * Сигнатуры событий для обновления координат модели
 */
export type ModelEmitsCoordinates<Value = MapCoordinates | undefined> = {
  /** Update coordinates event/ Событие обновления координат */
  'update:coordinates': [value: Value]
  /** Update model coordinates event/ Событие обновления координат модели */
  'update:modelCoordinates': [value: Value]
}

/**
 * Event signatures for model country updates/
 * Сигнатуры событий для обновления страны модели
 */
export type ModelEmitsCountry<Value = string> = {
  /** Update country event/ Событие обновления страны */
  'update:country': [value: Value]
  /** Update model country event/ Событие обновления страны модели */
  'update:modelCountry': [value: Value]
}

/**
 * Event signatures for model digits updates/
 * Сигнатуры событий для обновления цифр номера модели
 */
export type ModelEmitsDigits<Value = string | undefined> = {
  /** Update digits event/ Событие обновления цифр номера */
  'update:digits': [value: Value]
  /** Update model digits event/ Событие обновления цифр номера модели */
  'update:modelDigits': [value: Value]
}

/**
 * Event signatures for model E.164 updates/
 * Сигнатуры событий для обновления номера E.164 модели
 */
export type ModelEmitsE164<Value = string | undefined> = {
  /** Update E.164 event/ Событие обновления номера E.164 */
  'update:e164': [value: Value]
  /** Update model E.164 event/ Событие обновления номера E.164 модели */
  'update:modelE164': [value: Value]
}

/**
 * Event signatures for model files updates/
 * Сигнатуры событий для обновления файлов модели
 */
export type ModelEmitsFiles<Value = FileList | undefined> = {
  /** Update files event/ Событие обновления файлов */
  'update:files': [value: Value]
  /** Update model files event/ Событие обновления файлов модели */
  'update:modelFiles': [value: Value]
}

/**
 * Event signatures for model loop updates/
 * Сигнатуры событий для обновления повтора модели
 */
export type ModelEmitsLoop<Value = boolean> = {
  /** Update loop event/ Событие обновления повтора */
  'update:loop': [value: Value]
  /** Update model loop event/ Событие обновления повтора модели */
  'update:modelLoop': [value: Value]
}

/**
 * Event signatures for model map type updates/
 * Сигнатуры событий для обновления типа карты модели
 */
export type ModelEmitsMapType<Value = MapType> = {
  /** Update map type event/ Событие обновления типа карты */
  'update:mapType': [value: Value]
  /** Update model map type event/ Событие обновления типа карты модели */
  'update:modelMapType': [value: Value]
}

/**
 * Event signatures for model menu updates/
 * Сигнатуры событий для обновления меню модели
 */
export type ModelEmitsMenu<Value = string | undefined> = {
  /** Update menu event/ Событие обновления меню */
  'update:menu': [value: Value]
  /** Update model menu event/ Событие обновления меню модели */
  'update:modelMenu': [value: Value]
}

/**
 * Event signatures for model muted updates/
 * Сигнатуры событий для обновления беззвучного режима модели
 */
export type ModelEmitsMuted<Value = boolean> = {
  /** Update muted event/ Событие обновления беззвучного режима */
  'update:muted': [value: Value]
  /** Update model muted event/ Событие обновления беззвучного режима модели */
  'update:modelMuted': [value: Value]
}

/**
 * Event signatures for model open updates/
 * Сигнатуры событий для обновления открытия модели
 */
export type ModelEmitsOpen<Value = boolean> = {
  /** Update open event/ Событие обновления открытия */
  'update:open': [value: Value]
  /** Update model open event/ Событие обновления открытия модели */
  'update:modelOpen': [value: Value]
}

/**
 * Event signatures for model page updates/
 * Сигнатуры событий для обновления страницы модели
 */
export type ModelEmitsPage<Value = number> = {
  /** Update page event/ Событие обновления страницы */
  'update:page': [value: Value]
  /** Update model page event/ Событие обновления страницы модели */
  'update:modelPage': [value: Value]
}

/**
 * Event signatures for model place updates/
 * Сигнатуры событий для обновления места модели
 */
export type ModelEmitsPlace<Value = MapPlaceData | undefined> = {
  /** Update place event/ Событие обновления места */
  'update:place': [value: Value]
  /** Update model place event/ Событие обновления места модели */
  'update:modelPlace': [value: Value]
}

/**
 * Event signatures for model playing updates/
 * Сигнатуры событий для обновления состояния воспроизведения модели
 */
export type ModelEmitsPlaying<Value = boolean> = {
  /** Update playing event/ Событие обновления состояния воспроизведения */
  'update:playing': [value: Value]
  /** Update model playing event/ Событие обновления состояния воспроизведения модели */
  'update:modelPlaying': [value: Value]
}

/**
 * Event signatures for model selected updates/
 * Сигнатуры событий для обновления выбранного значения модели
 */
export type ModelEmitsSelected<Value = string> = {
  /** Update value event/ Событие обновления значения */
  'update:selected': [value: Value]
  /** Update model value event/ Событие обновления значения модели */
  'update:modelSelected': [value: Value]
}

/**
 * Event signatures for model time updates/
 * Сигнатуры событий для обновления времени модели
 */
export type ModelEmitsTime<Value = number> = {
  /** Update time event/ Событие обновления времени */
  'update:time': [value: Value]
  /** Update model time event/ Событие обновления времени модели */
  'update:modelTime': [value: Value]
}

/**
 * Event signatures for model volume updates/
 * Сигнатуры событий для обновления громкости модели
 */
export type ModelEmitsVolume<Value = number> = {
  /** Update volume event/ Событие обновления громкости */
  'update:volume': [value: Value]
  /** Update model volume event/ Событие обновления громкости модели */
  'update:modelVolume': [value: Value]
}

/**
 * Event signatures for model zoom updates/
 * Сигнатуры событий для обновления масштаба модели
 */
export type ModelEmitsZoom<Value = MapZoom> = {
  /** Update zoom event/ Событие обновления масштаба */
  'update:zoom': [value: Value]
  /** Update model zoom event/ Событие обновления масштаба модели */
  'update:modelZoom': [value: Value]
}

/**
 * Props for model value used with v-model/
 * Свойства для значения модели, используемого с v-model
 */
export type ModelProps<Value = string, EmitsValue = Value> = {
  /** Model value prop/ Свойство значения модели */
  'modelValue'?: Value
  /** Update value handler/ Обработчик обновления значения */
  'onUpdate:value'?: ModelUpdateHandler<EmitsValue>
  /** Update model value handler/ Обработчик обновления значения модели */
  'onUpdate:modelValue'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model center used with v-model:center/
 * Свойства для центра модели, используемого с v-model:center
 */
export type ModelPropsCenter<Value = MapCoordinates | undefined, EmitsValue = Value> = {
  /** Center prop/ Свойство центра */
  'center'?: Value
  /** Model center prop/ Свойство центра модели */
  'modelCenter'?: Value
  /** Update center handler/ Обработчик обновления центра */
  'onUpdate:center'?: ModelUpdateHandler<EmitsValue>
  /** Update model center handler/ Обработчик обновления центра модели */
  'onUpdate:modelCenter'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model compact used with v-model/
 * Свойства для значения компактности модели, используемого с v-model
 */
export type ModelPropsCompact<Value = boolean, EmitsValue = Value> = {
  /** Model value prop/ Свойство значения модели */
  'modelCompact'?: Value
  /** Update value handler/ Обработчик обновления значения */
  'onUpdate:compact'?: ModelUpdateHandler<EmitsValue>
  /** Update model value handler/ Обработчик обновления значения модели */
  'onUpdate:modelCompact'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model coordinates used with v-model:coordinates/
 * Свойства для координат модели, используемых с v-model:coordinates
 */
export type ModelPropsCoordinates<Value = MapCoordinates | undefined, EmitsValue = Value> = {
  /** Coordinates prop/ Свойство координат */
  'coordinates'?: Value
  /** Model coordinates prop/ Свойство координат модели */
  'modelCoordinates'?: Value
  /** Update coordinates handler/ Обработчик обновления координат */
  'onUpdate:coordinates'?: ModelUpdateHandler<EmitsValue>
  /** Update model coordinates handler/ Обработчик обновления координат модели */
  'onUpdate:modelCoordinates'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model country used with v-model/
 * Свойства для страны модели, используемой с v-model
 */
export type ModelPropsCountry<Value = string, EmitsValue = Value> = {
  /** Country prop/ Свойство страны */
  'country'?: Value
  /** Model country prop/ Свойство страны модели */
  'modelCountry'?: Value
  /** Update country handler/ Обработчик обновления страны */
  'onUpdate:country'?: ModelUpdateHandler<EmitsValue>
  /** Update model country handler/ Обработчик обновления страны модели */
  'onUpdate:modelCountry'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model digits used with v-model:digits/
 * Свойства для цифр номера модели, используемых с v-model:digits
 */
export type ModelPropsDigits<Value = string | undefined, EmitsValue = Value> = {
  /** Digits prop/ Свойство цифр номера */
  'digits'?: Value
  /** Model digits prop/ Свойство цифр номера модели */
  'modelDigits'?: Value
  /** Update digits handler/ Обработчик обновления цифр номера */
  'onUpdate:digits'?: ModelUpdateHandler<EmitsValue>
  /** Update model digits handler/ Обработчик обновления цифр номера модели */
  'onUpdate:modelDigits'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model E.164 used with v-model:e164/
 * Свойства для номера E.164 модели, используемого с v-model:e164
 */
export type ModelPropsE164<Value = string | undefined, EmitsValue = Value> = {
  /** E.164 prop/ Свойство номера E.164 */
  'e164'?: Value
  /** Model E.164 prop/ Свойство номера E.164 модели */
  'modelE164'?: Value
  /** Update E.164 handler/ Обработчик обновления номера E.164 */
  'onUpdate:e164'?: ModelUpdateHandler<EmitsValue>
  /** Update model E.164 handler/ Обработчик обновления номера E.164 модели */
  'onUpdate:modelE164'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model files used with v-model/
 * Свойства для файлов модели, используемых с v-model
 */
export type ModelPropsFiles<Value = FileList | undefined, EmitsValue = Value> = {
  /** Files prop/ Свойство файлов */
  'files'?: Value
  /** Model files prop/ Свойство файлов модели */
  'modelFiles'?: Value
  /** Update files handler/ Обработчик обновления файлов */
  'onUpdate:files'?: ModelUpdateHandler<EmitsValue>
  /** Update model files handler/ Обработчик обновления файлов модели */
  'onUpdate:modelFiles'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model loop used with v-model:loop/
 * Свойства для повтора модели, используемого с v-model:loop
 */
export type ModelPropsLoop<Value = boolean, EmitsValue = Value> = {
  /** Loop prop/ Свойство повтора */
  'loop'?: Value
  /** Model loop prop/ Свойство повтора модели */
  'modelLoop'?: Value
  /** Update loop handler/ Обработчик обновления повтора */
  'onUpdate:loop'?: ModelUpdateHandler<EmitsValue>
  /** Update model loop handler/ Обработчик обновления повтора модели */
  'onUpdate:modelLoop'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model map type used with v-model:mapType/
 * Свойства для типа карты модели, используемого с v-model:mapType
 */
export type ModelPropsMapType<Value = MapType, EmitsValue = Value> = {
  /** Map type prop/ Свойство типа карты */
  'mapType'?: Value
  /** Model map type prop/ Свойство типа карты модели */
  'modelMapType'?: Value
  /** Update map type handler/ Обработчик обновления типа карты */
  'onUpdate:mapType'?: ModelUpdateHandler<EmitsValue>
  /** Update model map type handler/ Обработчик обновления типа карты модели */
  'onUpdate:modelMapType'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model menu used with v-model/
 * Свойства для значения меню модели, используемого с v-model
 */
export type ModelPropsMenu<Value = string | undefined, EmitsValue = Value> = {
  /** Model value prop/ Свойство значения модели */
  'modelMenu'?: Value
  /** Update value handler/ Обработчик обновления значения */
  'onUpdate:menu'?: ModelUpdateHandler<EmitsValue>
  /** Update model value handler/ Обработчик обновления значения модели */
  'onUpdate:modelMenu'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model muted used with v-model:muted/
 * Свойства для беззвучного режима модели, используемого с v-model:muted
 */
export type ModelPropsMuted<Value = boolean, EmitsValue = Value> = {
  /** Muted prop/ Свойство беззвучного режима */
  'muted'?: Value
  /** Model muted prop/ Свойство беззвучного режима модели */
  'modelMuted'?: Value
  /** Update muted handler/ Обработчик обновления беззвучного режима */
  'onUpdate:muted'?: ModelUpdateHandler<EmitsValue>
  /** Update model muted handler/ Обработчик обновления беззвучного режима модели */
  'onUpdate:modelMuted'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model open used with v-model/
 * Свойства для значения открытия модели, используемого с v-model
 */
export type ModelPropsOpen<Value = boolean, EmitsValue = Value> = {
  /** Model value prop/ Свойство значения модели */
  'modelOpen'?: Value
  /** Update value handler/ Обработчик обновления значения */
  'onUpdate:open'?: ModelUpdateHandler<EmitsValue>
  /** Update model value handler/ Обработчик обновления значения модели */
  'onUpdate:modelOpen'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model page used with v-model:page/
 * Свойства для страницы модели, используемой с v-model:page
 */
export type ModelPropsPage<Value = number, EmitsValue = Value> = {
  /** Page prop/ Свойство страницы */
  'page'?: Value
  /** Model page prop/ Свойство страницы модели */
  'modelPage'?: Value
  /** Update page handler/ Обработчик обновления страницы */
  'onUpdate:page'?: ModelUpdateHandler<EmitsValue>
  /** Update model page handler/ Обработчик обновления страницы модели */
  'onUpdate:modelPage'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model place used with v-model:place/
 * Свойства для места модели, используемого с v-model:place
 */
export type ModelPropsPlace<Value = MapPlaceData | undefined, EmitsValue = Value> = {
  /** Place prop/ Свойство места */
  'place'?: Value
  /** Model place prop/ Свойство места модели */
  'modelPlace'?: Value
  /** Update place handler/ Обработчик обновления места */
  'onUpdate:place'?: ModelUpdateHandler<EmitsValue>
  /** Update model place handler/ Обработчик обновления места модели */
  'onUpdate:modelPlace'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model playing used with v-model:playing/
 * Свойства для состояния воспроизведения модели, используемого с v-model:playing
 */
export type ModelPropsPlaying<Value = boolean, EmitsValue = Value> = {
  /** Playing prop/ Свойство состояния воспроизведения */
  'playing'?: Value
  /** Model playing prop/ Свойство состояния воспроизведения модели */
  'modelPlaying'?: Value
  /** Update playing handler/ Обработчик обновления состояния воспроизведения */
  'onUpdate:playing'?: ModelUpdateHandler<EmitsValue>
  /** Update model playing handler/ Обработчик обновления состояния воспроизведения модели */
  'onUpdate:modelPlaying'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model selected used with v-model/
 * Свойства для выбранного значения модели, используемого с v-model
 */
export type ModelPropsSelected<Value = string, EmitsValue = Value> = {
  /** Model value prop/ Свойство значения модели */
  'modelSelected'?: Value
  /** Update value handler/ Обработчик обновления значения */
  'onUpdate:selected'?: ModelUpdateHandler<EmitsValue>
  /** Update model value handler/ Обработчик обновления значения модели */
  'onUpdate:modelSelected'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model time used with v-model:time/
 * Свойства для времени модели, используемого с v-model:time
 */
export type ModelPropsTime<Value = number, EmitsValue = Value> = {
  /** Time prop/ Свойство времени */
  'time'?: Value
  /** Model time prop/ Свойство времени модели */
  'modelTime'?: Value
  /** Update time handler/ Обработчик обновления времени */
  'onUpdate:time'?: ModelUpdateHandler<EmitsValue>
  /** Update model time handler/ Обработчик обновления времени модели */
  'onUpdate:modelTime'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model volume used with v-model:volume/
 * Свойства для громкости модели, используемого с v-model:volume
 */
export type ModelPropsVolume<Value = number, EmitsValue = Value> = {
  /** Volume prop/ Свойство громкости */
  'volume'?: Value
  /** Model volume prop/ Свойство громкости модели */
  'modelVolume'?: Value
  /** Update volume handler/ Обработчик обновления громкости */
  'onUpdate:volume'?: ModelUpdateHandler<EmitsValue>
  /** Update model volume handler/ Обработчик обновления громкости модели */
  'onUpdate:modelVolume'?: ModelUpdateHandler<EmitsValue>
}

/**
 * Props for model zoom used with v-model:zoom/
 * Свойства для масштаба модели, используемого с v-model:zoom
 */
export type ModelPropsZoom<Value = MapZoom, EmitsValue = Value> = {
  /** Zoom prop/ Свойство масштаба */
  'zoom'?: Value
  /** Model zoom prop/ Свойство масштаба модели */
  'modelZoom'?: Value
  /** Update zoom handler/ Обработчик обновления масштаба */
  'onUpdate:zoom'?: ModelUpdateHandler<EmitsValue>
  /** Update model zoom handler/ Обработчик обновления масштаба модели */
  'onUpdate:modelZoom'?: ModelUpdateHandler<EmitsValue>
}
