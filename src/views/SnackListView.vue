<script setup lang="ts">
import { CCard, CCardImageOverlay, CCardImage, CCardText, CCardTitle, CCol, CContainer, CRow } from '@coreui/vue'
import { snacks } from '../data/snacks'
</script>

<template>
  <CContainer>
    <h1>Snacks2Share</h1>
    <CRow class="gy-4">
      <CCol v-for="snack in snacks" :key="snack.id" xs="12" md="4">
        <RouterLink
          :to="{ name: 'snack-detail', params: { id: snack.id } }"
          class="snack-card-link d-block h-100 text-decoration-none text-reset"
        >
          <CCard class="h-100">
            <CCardImage
              class="snack-card-image"
              orientation="top"
              :src="snack.image"
              :alt="snack.name"
            />
            <CCardImageOverlay class="d-flex flex-column justify-content-end p-0">
              <div class="snack-caption">
                <CCardTitle class="text-on-white mb-1">{{ snack.name }}</CCardTitle>
                <CCardText class="text-on-white mb-0">{{ snack.description }}</CCardText>
              </div>
            </CCardImageOverlay>
          </CCard>
        </RouterLink>
      </CCol>
    </CRow>
    <footer class="mt-5 pt-4 border-top text-center">
      <RouterLink :to="{ name: 'references' }">Nachweise</RouterLink>
      <p class="mb-0">Nichtkommerzielle, private Website zu Unterhaltungszwecken. Alle Inhalte © Helen Bohleber, sofern nicht anders angegeben.</p>
    </footer>
  </CContainer>
</template>

<style scoped>
h1 {
  padding: 32px;
  text-align: center;
}

.snack-card-link :deep(.snack-card-image) {
  transition: filter 0.2s ease;
}

.snack-card-link:hover :deep(.snack-card-image),
.snack-card-link:focus-visible :deep(.snack-card-image) {
  filter: brightness(0.75);
}

.snack-caption {
  width: 100%;
  padding: 0.75rem 1rem;
  background-color: rgba(242, 240, 239, 0.75);
}
</style>
