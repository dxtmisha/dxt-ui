<script setup lang="ts">
import { ref } from 'vue'
import { GeoRef } from '@dxtmisha/functional'
import {
  Translate,
  TRANSLATE_GLOBAL_PREFIX
} from '@dxtmisha/functional-basic'

import { CmsAuthenticatedWarning } from '../../../../cms/src/components/CmsAuthenticatedWarning'
import { translateList } from '../../../../cms/src/media/translate/translate'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsAuthenticatedWarningPage'
})

const AVAILABLE_LANGUAGES = [
  'en',
  'ru',
  'vi',
  'ar',
  'de',
  'es',
  'fr',
  'he',
  'it',
  'ja',
  'ko',
  'pl',
  'pt',
  'tr',
  'uk',
  'zh'
] as const

type DemoLanguage = (typeof AVAILABLE_LANGUAGES)[number]

const customLabel = ref<string | undefined>(undefined)
const isMounted = ref<boolean>(true)
const activeLanguage = ref<DemoLanguage>('en')

const setLabelPreset = (value?: string): void => {
  customLabel.value = value
}

const updateCustomLabel = (value: unknown): void => {
  customLabel.value = String(value ?? '')
}

const switchLanguage = async (language: DemoLanguage): Promise<void> => {
  const key = language === 'en' ? TRANSLATE_GLOBAL_PREFIX : language
  const loader = translateList[key]
  if (loader) {
    const dictionary = await loader()
    Translate.addSyncByLocation({
      [language]: dictionary
    })
  }
  GeoRef.set(language)
  activeLanguage.value = language
}
</script>

<template>
  <D1Page label="CmsAuthenticatedWarning">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsAuthenticatedWarning">
      <D1Group label="Default Authenticated Warning">
        <DemoBox data-testid="cms-authenticated-warning-demo-default">
          <CmsAuthenticatedWarning />
        </DemoBox>
      </D1Group>

      <D1Group label="Custom Label Prop & Fallback">
        <DemoBox data-testid="cms-authenticated-warning-demo-custom">
          <CmsAuthenticatedWarning :label="customLabel" />
        </DemoBox>
        <D1Input
          :model-value="customLabel ?? ''"
          name="customLabel"
          label="Custom label"
          @update:model-value="updateCustomLabel"
        />
        <DemoFlex>
          <D1Button
            label="Default (undefined)"
            :primary="customLabel === undefined"
            :outline="customLabel !== undefined"
            size="sm"
            @click="setLabelPreset(undefined)"
          />
          <D1Button
            label="Empty string fallback"
            :primary="customLabel === ''"
            :outline="customLabel !== ''"
            size="sm"
            @click="setLabelPreset('')"
          />
          <D1Button
            label="Custom text"
            size="sm"
            outline
            @click="setLabelPreset('You are currently signed in. Sign out first to continue.')"
          />
          <D1Button
            label="Long / Unicode"
            size="sm"
            outline
            @click="setLabelPreset('Вы уже вошли в систему (Tiếng Việt • العربية • 日本語) — выйдите из текущей сессии перед повторной авторизацией.')"
          />
        </DemoFlex>
        <DemoValue label="Current label prop" :value="customLabel === undefined ? 'undefined' : JSON.stringify(customLabel)" />
      </D1Group>

      <D1Group label="Localization & RTL">
        <DemoFlex>
          <D1Button
            v-for="language in AVAILABLE_LANGUAGES"
            :key="language"
            :label="language"
            :primary="activeLanguage === language"
            :outline="activeLanguage !== language"
            size="sm"
            @click="switchLanguage(language)"
          />
        </DemoFlex>
        <DemoValue label="Language" :value="activeLanguage" />
      </D1Group>

      <D1Group label="Responsive Containers">
        <DemoBox class="demo-cms-authenticated-warning-page__narrow" data-testid="cms-authenticated-warning-demo-narrow">
          <CmsAuthenticatedWarning />
        </DemoBox>
        <DemoBox class="demo-cms-authenticated-warning-page__medium" data-testid="cms-authenticated-warning-demo-medium">
          <CmsAuthenticatedWarning label="You are currently signed in. Sign out first to continue." />
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount Warning' : 'Mount Warning'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted" />
        </DemoFlex>
        <DemoBox v-if="isMounted" data-testid="cms-authenticated-warning-demo-lifecycle">
          <CmsAuthenticatedWarning />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-authenticated-warning-page {
  &__narrow {
    max-width: 320px;
  }

  &__medium {
    max-width: 480px;
  }
}
</style>
