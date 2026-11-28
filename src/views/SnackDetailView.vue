<script setup lang="ts">
import { computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { CButton, CCard, CCardBody, CCardTitle, CCol, CContainer, CChip, CRow } from '@coreui/vue'
import { useVueToPrint } from 'vue-to-print'
import { snacks } from '../data/snacks'
import BackToSnacksLink from '../components/BackToSnacksLink.vue'

const route = useRoute()
const printContent = ref<HTMLElement | null>(null)
const snack = computed(() => {
  const id = route.params.id
  return typeof id === 'string' ? snacks.find((item) => item.id === id) : undefined
})

const getPrintContent = () => {
  if (!printContent.value) {
    throw new Error('Snack details are not available to print.')
  }
  return printContent.value
}

const { handlePrint } = useVueToPrint({
  content: getPrintContent,
  documentTitle: computed(() => snack.value?.name ?? 'Snack recipe'),
})
</script>

<template>
  <CContainer>
    <div class="page-actions">
      <BackToSnacksLink />
      <CButton
        v-if="snack"
        color="primary"
        aria-label="Rezept drucken"
        title="Rezept drucken"
        class="print-button"
        @click="handlePrint"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="22"
          height="22"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M7 8V3h10v5M7 17H5a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
          <path d="M7 14h10v7H7z" />
          <path d="M17 11h.01" />
        </svg>
      </CButton>
    </div>
    <div v-if="snack" ref="printContent" class="print-content mt-3">
      <img :src="snack.image" :alt="snack.name" class="snack-detail-image bottom-spacing" />
      <CRow class="g-3 align-items-center bottom-spacing">
        <CCol md="6">
          <h1>{{ snack.name }}</h1>
        </CCol>
        <CCol md="6">
          <div class="infos">
            <div class="info-chips">
              <CChip v-if="snack.fridgeDuration" class="d-inline-flex align-items-center gap-2" color="info">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" />
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" transform="rotate(60 12 12)" />
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" transform="rotate(120 12 12)" />
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" transform="rotate(180 12 12)" />
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" transform="rotate(240 12 12)" />
                  <path d="M12 12V2M12 6 9 3M12 6l3-3" transform="rotate(300 12 12)" />
                </svg>
                <span>{{ snack.fridgeDuration }} im Kühlschrank</span>
              </CChip>
              <CChip v-if="snack.preheat" class="d-inline-flex align-items-center gap-2" color="warning">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 8h18" />
                  <circle cx="7" cy="5.5" r=".5" />
                  <circle cx="12" cy="5.5" r=".5" />
                  <circle cx="17" cy="5.5" r=".5" />
                  <rect x="6" y="11" width="12" height="7" rx="1" />
                  <path d="M10 13.5h4" />
                </svg>
                <span>{{ snack.preheat }}°C Ober-/Unterhitze</span>
              </CChip>
              <CChip v-if="snack.bakingDuration" class="d-inline-flex align-items-center gap-2" color="danger">
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <circle cx="12" cy="12" r="9" />
                  <path d="M12 7v5l3 2" />
                </svg>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="24"
                  height="24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                >
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <path d="M3 8h18" />
                  <circle cx="7" cy="5.5" r=".5" />
                  <circle cx="12" cy="5.5" r=".5" />
                  <circle cx="17" cy="5.5" r=".5" />
                  <rect x="6" y="11" width="12" height="7" rx="1" />
                  <path d="M10 13.5h4" />
                </svg>
                <span>{{ snack.bakingDuration }} Minuten</span>
              </CChip>
            </div>
          </div>
        </CCol>
      </CRow>

      <CRow class="g-3 bottom-spacing">
        <CCol md="8">
          <CCard class="h-100 recipe-step">
            <CCardBody>
              <CCardTitle>Zutaten</CCardTitle>
              <ul>
                <li v-for="ingredient in snack.ingredients" :key="ingredient">{{ ingredient }}</li>
              </ul>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow class="g-3 bottom-spacing">
        <CCol md="8">
          <CCard class="h-100 recipe-step">
            <CCardBody>
              <CCardTitle>Zubereitung</CCardTitle>
              <ol>
                <li v-for="recipeStep in snack.recipe" :key="recipeStep">{{ recipeStep }}</li>
              </ol>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <CRow v-if="snack.secondImage" class="g-3 bottom-spacing secondImage">
        <CCol md="4">
          <CCard class="h-100">
            <CCardBody>
              <CCardTitle>Backform</CCardTitle>
              <img :src="snack.secondImage" :alt="snack.name + ' Backform'" class="snack-detail-image" />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </div>
    <h1 v-else class="mt-3">Snack was already eaten</h1>
  </CContainer>
</template>

<style scoped>
.page-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 32px;
}

.print-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.bottom-spacing {
  margin-bottom: 32px;
}

.recipe-step {
  max-width: 720px;
}

.snack-detail-image {
  display: block;
  width: 100%;
  height: 360px;
  object-fit: cover;
}

.infos {
  text-align: right;
}

.info-chips {
  display: flex;
  flex-direction: row;
  justify-content: flex-end;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.5rem;
}

@media print {
  .print-content {
    color: #000;
  }

  .snack-detail-image {
    height: 55mm;
    margin-left: 0 !important;
    object-fit: cover;
  }

  .bottom-spacing {
    margin-bottom: 8mm;
    margin-left: 8mm;
    margin-right: 8mm;
  }

  .print-content :deep(.card) {
    border: 1px solid #999;
    box-shadow: none;
    break-inside: avoid;
  }

  .recipe-step {
    max-width: none;
  }

  .print-content :deep(.badge) {
    color: #000 !important;
    background: transparent !important;
    border: 1px solid #777;
  }

  .secondImage {
    display: none;
  }
}
</style>