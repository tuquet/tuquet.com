<script setup lang="ts">
import { PROJECTS } from '~/data/site-showcase'
import { siteLang } from '~/logics'
</script>

<template>
  <section class="max-w-[620px] mx-auto">
    <div class="flex flex-col gap-1">
      <a
        v-for="project in PROJECTS"
        :key="project.id"
        :href="project.href"
        target="_blank"
        rel="noopener noreferrer"
        class="group py-5 first:pt-1 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 sm:gap-6 no-underline transition-opacity hover:opacity-80"
      >
        <div class="min-w-0 flex-1">
          <div class="flex items-baseline gap-2">
            <span class="text-[15px] font-medium text-foreground tracking-tight">
              {{ project.title }}
            </span>
            <span v-if="project.status" class="text-[12px] text-muted-foreground font-normal">
              {{ project.status }}
            </span>
          </div>
          <p class="text-[14px] leading-[1.55] text-muted-foreground m-0 mt-1">
            {{ siteLang === 'vi' ? project.descVi : project.desc }}
          </p>
        </div>

        <span class="text-[13px] text-muted-foreground/80 group-hover:text-foreground transition-colors whitespace-nowrap shrink-0 sm:text-right">
          {{ project.domain }}
        </span>
      </a>
    </div>

    <div class="mt-8 pt-4 text-[13px] text-muted-foreground">
      {{ siteLang === 'vi' ? 'Dự án doanh nghiệp & đối tác: ' : 'Enterprise delivery & clients: ' }}
      <RouterLink to="/clients" class="text-foreground underline decoration-border underline-offset-4 hover:decoration-foreground transition-colors">
        {{ siteLang === 'vi' ? 'xem khách hàng →' : 'view clients →' }}
      </RouterLink>
    </div>
  </section>
</template>
