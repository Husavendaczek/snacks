<script setup lang="ts">
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { CCard, CCardBody, CCardImage, CCardText, CCardTitle, CContainer } from '@coreui/vue'
import { snacks } from '../data/snacks'

const route = useRoute()
const snack = computed(() => {
  const id = route.params.id
  return typeof id === 'string' ? snacks.find((item) => item.id === id) : undefined
})
</script>

<template>
  <CContainer>
    <RouterLink to="/">Back to snacks</RouterLink>
    <CCard v-if="snack" class="mt-3">
      <CCardImage orientation="top" :src="snack.image" :alt="snack.name" />
      <CCardBody>
        <CCardTitle>{{ snack.name }}</CCardTitle>
        <CCardText>{{ snack.description }}</CCardText>
      </CCardBody>
    </CCard>
    <h1 v-else class="mt-3">Snack was already eaten</h1>
  </CContainer>
</template>
