<script setup lang="ts">
import { CCard, CCardBody, CCardImage, CCardText, CCardTitle, CCol, CContainer, CRow } from '@coreui/vue'
import { snacks } from '../data/snacks'
</script>

<template>
  <CContainer>
    <h1>Snacks2Share</h1>
    <CRow>
      <CCol v-for="snack in snacks" :key="snack.id" sm="auto">
        <RouterLink
          :to="{ name: 'snack-detail', params: { id: snack.id } }"
          class="text-decoration-none text-reset"
        >
          <CCard class="h-100">
            <CCardImage orientation="top" :src="snack.image" :alt="snack.name" />
            <CCardBody>
              <CCardTitle>{{ snack.name }}</CCardTitle>
              <CCardText>{{ snack.description }}</CCardText>
            </CCardBody>
          </CCard>
        </RouterLink>
      </CCol>
    </CRow>
  </CContainer>
</template>
