<script setup lang="ts">
import { COMPANIES } from '~/data/registry'

const props = withDefaults(defineProps<{
  lang?: 'en' | 'vi'
}>(), {
  lang: 'en',
})

const headers = computed(() => props.lang === 'vi'
  ? ['Từ', 'Đến', 'Doanh nghiệp', 'Vị trí', 'Phạm vi chính']
  : ['From', 'To', 'Company', 'Position', 'Key Scope'])

function scrollToAnchor(anchor?: string) {
  if (!anchor || typeof document === 'undefined')
    return
  const key = anchor.replace(/^#/, '')
  const candidates = document.querySelectorAll<HTMLElement>(`[data-cv-anchor="${key}"]`)
  for (const el of candidates) {
    if (el.offsetParent !== null) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      return
    }
  }
  const fallback = document.getElementById(key)
  fallback?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}
</script>

<template>
  <table>
    <thead>
      <tr>
        <th v-for="col in headers" :key="col">{{ col }}</th>
      </tr>
    </thead>
    <tbody>
      <tr v-for="company in COMPANIES" :key="company.id">
        <td class="whitespace-nowrap">{{ company.from }}</td>
        <td class="whitespace-nowrap">{{ props.lang === 'vi' && company.toVi ? company.toVi : company.to }}</td>
        <td>
          <strong>{{ company.name }}</strong>
          (<a :href="company.url" target="_blank" rel="noopener">{{ company.domain }}</a>)
        </td>
        <td>{{ company.role }}</td>
        <td>
          <a
            v-if="company.cvAnchor"
            :href="company.cvAnchor"
            class="cv-scope-link"
            @click.prevent="scrollToAnchor(company.cvAnchor)"
          >{{ props.lang === 'vi' && company.scopeVi ? company.scopeVi : company.scope }}</a>
          <template v-else>{{ props.lang === 'vi' && company.scopeVi ? company.scopeVi : company.scope }}</template>
        </td>
      </tr>
    </tbody>
  </table>
</template>
