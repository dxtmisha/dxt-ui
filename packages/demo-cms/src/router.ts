import type { RouteRecordRaw } from 'vue-router'

import { sections } from './navigation'

import HomePage from './pages/HomePage.vue'

// Declared up front, so that a direct visit to a section matches before the CMS plugin adds its routes
export const routes: RouteRecordRaw[] = sections.map(({ id, data }) => ({
  path: String(data?.to),
  name: id,
  component: HomePage
}))
