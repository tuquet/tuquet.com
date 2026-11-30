<script setup lang="ts">
import { Tabs, TabsContent, TabsList, TabsTrigger } from '~/components/ui/tabs'
import { siteLang } from '~/logics'
import SponsorsCircles from './SponsorsCircles.vue'
import SponsorsTiers from './SponsorsTiers.vue'

const activeTab = ref<'circle' | 'category'>('circle')
</script>

<template>
  <Tabs v-model="activeTab" class="items-center mt-5">
    <TabsList>
      <TabsTrigger value="circle">
        {{ siteLang === 'vi' ? 'Bản đồ bong bóng' : 'Bubble Map' }}
      </TabsTrigger>
      <TabsTrigger value="category">
        {{ siteLang === 'vi' ? 'Theo danh mục' : 'By Category' }}
      </TabsTrigger>
    </TabsList>

    <TabsContent value="circle" class="w-full mt-4">
      <SponsorsCircles />
    </TabsContent>
    <TabsContent value="category" class="w-full mt-4">
      <SponsorsTiers />
    </TabsContent>
  </Tabs>
</template>
