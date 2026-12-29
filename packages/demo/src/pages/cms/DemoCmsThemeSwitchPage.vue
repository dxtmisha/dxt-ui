<script setup lang="ts">
import { computed, ref } from 'vue'
import { GeoRef, useMountedRef } from '@dxtmisha/functional'
import {
  Translate,
  TRANSLATE_GLOBAL_PREFIX
} from '@dxtmisha/functional-basic'

import { CmsThemeSwitch } from '../../../../cms/src/components/CmsThemeSwitch'
import { useCmsTheme } from '../../../../cms/src/composables/useCmsTheme'
import { translateList } from '../../../../cms/src/media/translate/translate'
import { CmsTheme } from '../../../../cms/src/types/cmsThemeTypes'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

defineOptions({
  name: 'DemoCmsThemeSwitchPage'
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

const {
  theme,
  resolvedTheme,
  isDarkTheme,
  setTheme
} = useCmsTheme()

const isClientMounted = useMountedRef()
const isDisabled = ref<boolean>(false)
const isMounted = ref<boolean>(true)
const activeLanguage = ref<DemoLanguage>('en')
const changeCount = ref<number>(0)
const lastActionResult = ref<string>('none')

const displayedTheme = computed<string>(() => isClientMounted.value ? theme.value : CmsTheme.auto)
const displayedResolvedTheme = computed<string>(() => isClientMounted.value ? resolvedTheme.value : CmsTheme.light)
const displayedIsDark = computed<boolean>(() => isClientMounted.value ? isDarkTheme.value : false)

const handleThemeChange = (nextTheme: CmsTheme): void => {
  changeCount.value += 1
  lastActionResult.value = `Event: change -> ${nextTheme} (#${changeCount.value})`
}

const applyPreset = (nextTheme: CmsTheme): void => {
  setTheme(nextTheme)
  lastActionResult.value = `Programmatic setTheme('${nextTheme}')`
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
  lastActionResult.value = `Language switched to ${language}`
}
</script>

<template>
  <D1Page label="CmsThemeSwitch">
    <D1Section description="Interactive visual testing page for @dxtmisha/cms CmsThemeSwitch (Auto / Light / Dark) designed for profile menus">
      <D1Group label="Default Theme Switch">
        <DemoBox data-testid="cms-theme-switch-demo-default">
          <CmsThemeSwitch
            :disabled="isDisabled"
            @change="handleThemeChange"
          />
        </DemoBox>
        <DemoFlex>
          <D1Button
            :label="isDisabled ? 'Enable Switch' : 'Disable Switch'"
            size="sm"
            outline
            @click="isDisabled = !isDisabled"
          />
          <D1Button
            label="Set Auto"
            size="sm"
            outline
            @click="applyPreset(CmsTheme.auto)"
          />
          <D1Button
            label="Set Light"
            size="sm"
            outline
            @click="applyPreset(CmsTheme.light)"
          />
          <D1Button
            label="Set Dark"
            size="sm"
            outline
            @click="applyPreset(CmsTheme.dark)"
          />
        </DemoFlex>
        <DemoValue label="Selected Theme" :value="displayedTheme" />
        <DemoValue label="Resolved Theme" :value="displayedResolvedTheme" />
        <DemoValue label="Is Dark (html.d1-dark)" :value="displayedIsDark" />
        <DemoValue label="Events (change)" :value="changeCount" />
        <DemoValue label="Last Action" :value="lastActionResult" />
      </D1Group>

      <D1Group label="Profile Menu Context Preview">
        <DemoBox class="demo-cms-theme-switch-page__menu" data-testid="cms-theme-switch-demo-profile-menu">
          <D1Block>
            <D1Cell
              label="Minh Nguyen"
              description="admin@example.com"
            />
            <D1Divider />
            <CmsThemeSwitch @change="handleThemeChange" />
          </D1Block>
        </DemoBox>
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
        <DemoBox class="demo-cms-theme-switch-page__narrow" data-testid="cms-theme-switch-demo-narrow">
          <CmsThemeSwitch />
        </DemoBox>
        <DemoBox class="demo-cms-theme-switch-page__medium" data-testid="cms-theme-switch-demo-medium">
          <CmsThemeSwitch :disabled="true" />
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle">
        <DemoFlex>
          <D1Button
            :label="isMounted ? 'Unmount Switch' : 'Mount Switch'"
            size="sm"
            outline
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted" />
        </DemoFlex>
        <DemoBox v-if="isMounted" data-testid="cms-theme-switch-demo-lifecycle">
          <CmsThemeSwitch />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-cms-theme-switch-page {
  &__menu {
    max-width: 320px;
  }

  &__narrow {
    max-width: 320px;
  }

  &__medium {
    max-width: 480px;
  }
}
</style>
