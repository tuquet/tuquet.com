<script setup lang="ts">
import { Badge } from '~/components/ui/badge'
import { Card, CardContent } from '~/components/ui/card'
import { siteLang } from '~/logics'
import { sponsors } from '../data/sponsors-data'

const companyItems = computed(() => sponsors.filter(c => c.tier === 'company'))
const clientItems = computed(() => sponsors.filter(c => c.tier === 'client'))

const cardSections = computed(() => [
  {
    watermark: siteLang.value === 'vi' ? 'DOANH NGHIỆP' : 'COMPANIES',
    title: siteLang.value === 'vi' ? 'Doanh nghiệp & Đội ngũ Kỹ thuật' : 'Companies & Engineering Teams',
    domainClass: 'text-amber-600 dark:text-amber-400',
    items: companyItems.value,
  },
  {
    watermark: siteLang.value === 'vi' ? 'KHÁCH HÀNG' : 'CLIENTS',
    title: siteLang.value === 'vi' ? 'Sản phẩm Khách hàng & Triển khai Doanh nghiệp' : 'Client Products & Enterprise Delivery',
    domainClass: 'text-emerald-600 dark:text-emerald-400',
    items: clientItems.value,
  },
])
</script>

<template>
  <div class="max-w-[var(--prose-max-width)] mx-auto py-4 text-left">
    <div v-for="section in cardSections" :key="section.watermark" class="mb-14">
      <div select-none relative h18 mt2 pointer-events-none>
        <span text-5em color-transparent absolute left--1rem top-0rem font-bold leading-1em text-stroke-1.5 text-stroke-hex-aaa op35 dark:op20>{{ section.watermark }}</span>
      </div>
      <div class="text-xs text-muted-foreground mb-3 tracking-wide uppercase">
        {{ section.title }}
      </div>
      <div class="flex flex-col gap-4 mt-2">
        <component
          :is="item.link?.startsWith('http') ? 'a' : 'RouterLink'"
          v-for="item in section.items"
          :key="item.id"
          class="no-underline! block group"
          v-bind="item.link?.startsWith('http') ? { href: item.link, target: '_blank', rel: 'noopener noreferrer' } : { to: item.link || '/clients' }"
        >
          <Card class="py-4 sm:py-5 transition-colors group-hover:bg-accent/40">
            <CardContent class="px-4 sm:px-5 flex items-start gap-4">
              <div class="size-14 shrink-0 rounded-xl border bg-background p-2 flex items-center justify-center">
                <img :src="item.logo" :alt="item.name" class="w-full h-full object-contain rounded-lg">
              </div>
              <div class="flex-auto min-w-0">
                <div class="flex flex-wrap items-center justify-between gap-2">
                  <div class="text-base font-semibold text-foreground">{{ item.name }}</div>
                  <div class="flex flex-wrap items-center gap-1.5">
                    <Badge v-if="item.role" variant="secondary" class="font-mono text-[11px]">{{ item.role }}</Badge>
                    <Badge v-if="item.via" variant="outline" class="font-mono text-[11px]">{{ siteLang === 'vi' && item.viaVi ? item.viaVi : item.via }}</Badge>
                    <Badge v-if="item.timeline" variant="outline" class="font-mono text-[11px] text-muted-foreground">{{ siteLang === 'vi' && item.timelineVi ? item.timelineVi : item.timeline }}</Badge>
                  </div>
                </div>
                <div v-if="item.domain" class="text-xs font-medium mt-0.5 font-mono" :class="section.domainClass">{{ siteLang === 'vi' && item.domainVi ? item.domainVi : item.domain }}</div>
                <p class="text-xs sm:text-sm text-muted-foreground mt-1.5 leading-relaxed">{{ siteLang === 'vi' && item.descVi ? item.descVi : item.desc }}</p>
                <div v-if="item.tags" class="flex flex-wrap gap-1.5 mt-2.5">
                  <Badge v-for="tag in item.tags" :key="tag" variant="secondary" class="rounded-md font-mono text-[10.5px] font-normal">
                    {{ tag }}
                  </Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </component>
      </div>
    </div>
  </div>
</template>
