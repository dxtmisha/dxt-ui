import {
  type StorybookArgsToList,
  StorybookCategory,
  StorybookControl
} from '../../types/storybookTypes'

/**
 * The wikiVideo object contains descriptions of properties for the Video component.
 *
 * Объект wikiVideo содержит описания свойств для компонента Video.
 */
export const wikiVideo: StorybookArgsToList = {
  'video.src': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Video source URL or direct media path',
        ru: 'URL источника видео или путь к медиафайлу'
      }
    }
  },
  'video.provider': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Explicit video provider identifier overriding URL auto-detection',
        ru: 'Явный идентификатор видеопровайдера вместо автоопределения по URL'
      }
    }
  },
  'video.controlsMode': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.option,
      type: ['custom', 'native', 'none'],
      description: {
        en: 'Controls presentation mode: accessible custom toolbar, native player controls, or none',
        ru: 'Режим отображения панели управления: пользовательская, нативная или без панели'
      }
    }
  },
  'video.aspectRatio': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['wide', 'standard', 'square', 'vertical', 'cinema', 'auto'],
      description: {
        en: 'Stage aspect ratio preset',
        ru: 'Пресет соотношения сторон сцены'
      }
    }
  },
  'video.fit': {
    type: StorybookControl.select,
    options: {
      category: StorybookCategory.style,
      type: ['contain', 'cover'],
      description: {
        en: 'Media scaling behavior inside the video stage',
        ru: 'Режим масштабирования медиа внутри сцены видео'
      }
    }
  },
  'video.preview': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.status,
      description: {
        en: 'Shows poster facade and play overlay before mounting the live player',
        ru: 'Показывает фасад с постером и кнопкой запуска до монтирования плеера'
      }
    }
  },
  'video.poster': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Poster image URL displayed before playback begins',
        ru: 'URL изображения-постера, отображаемого до начала воспроизведения'
      }
    }
  },
  'video.showProviderBadge': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.style,
      description: {
        en: 'Displays detected video provider name badge over the stage',
        ru: 'Отображает бейдж с названием определённого провайдера поверх сцены'
      }
    }
  },
  'video.errorMessage': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.value,
      description: {
        en: 'Custom error message displayed in the error overlay',
        ru: 'Пользовательский текст ошибки в оверлее ошибки'
      }
    }
  },
  'video.autoHideControls': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Automatically hides custom controls after inactivity while playing',
        ru: 'Автоматически скрывает пользовательскую панель после бездействия при воспроизведении'
      }
    }
  },
  'video.controlsHideDelay': {
    type: StorybookControl.number,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Delay in milliseconds before custom controls auto-hide',
        ru: 'Задержка в миллисекундах до автоскрытия пользовательской панели'
      }
    }
  },
  'video.showControls': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows playback controls (false hides both custom and native controls)',
        ru: 'Показывает панель управления (false скрывает и пользовательские, и нативные контролы)'
      }
    }
  },
  'video.showPlay': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows the play/pause toggle button in custom controls mode',
        ru: 'Показывает кнопку воспроизведения и паузы в пользовательской панели'
      }
    }
  },
  'video.showTimeline': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows the seek timeline bar in custom controls mode',
        ru: 'Показывает шкалу перемотки в пользовательской панели'
      }
    }
  },
  'video.showTime': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows current and total playback time readout',
        ru: 'Показывает текущее и общее время воспроизведения'
      }
    }
  },
  'video.showStop': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows the stop button in custom controls mode',
        ru: 'Показывает кнопку остановки в пользовательской панели'
      }
    }
  },
  'video.showVolume': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows mute toggle and volume slider group',
        ru: 'Показывает блок кнопки звука и ползунка громкости'
      }
    }
  },
  'video.showMute': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows the mute/unmute toggle button inside volume controls',
        ru: 'Показывает кнопку отключения звука в блоке громкости'
      }
    }
  },
  'video.showVolumeSlider': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows the volume level slider inside volume controls',
        ru: 'Показывает ползунок уровня громкости в блоке громкости'
      }
    }
  },
  'video.showPlaybackRate': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows playback speed toggle button',
        ru: 'Показывает кнопку переключения скорости воспроизведения'
      }
    }
  },
  'video.showLoop': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows loop toggle button',
        ru: 'Показывает кнопку повтора воспроизведения'
      }
    }
  },
  'video.showPictureInPicture': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows Picture-in-Picture button',
        ru: 'Показывает кнопку режима картинка-в-картинке'
      }
    }
  },
  'video.showFullscreen': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Shows fullscreen toggle button',
        ru: 'Показывает кнопку полноэкранного режима'
      }
    }
  },
  'video.keyboard': {
    type: StorybookControl.boolean,
    options: {
      category: StorybookCategory.option,
      description: {
        en: 'Enables keyboard playback shortcuts on the player root',
        ru: 'Включает горячие клавиши управления на корневом элементе плеера'
      }
    }
  },
  'video.iconMore': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon name for the overflow menu trigger button shown on narrow containers',
        ru: 'Иконка кнопки вызова меню переполнения на узких контейнерах'
      }
    }
  },
  'video.iconPlaybackRate': {
    type: StorybookControl.string,
    options: {
      category: StorybookCategory.icon,
      description: {
        en: 'Icon name for the playback speed item inside the overflow menu',
        ru: 'Иконка пункта скорости воспроизведения внутри меню переполнения'
      }
    }
  }
}
