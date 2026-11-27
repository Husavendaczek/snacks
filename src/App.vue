<script setup lang="ts">
import { CButton, CCard, CCardBody, CCardImage, CCardText, CCardTitle, CCol, CContainer, CRow } from '@coreui/vue'

const snacks = [
  { name: 'Schokotraum', description: 'vegan, Schokolade, Mandeln', image: '/schokotraum.jpg' },
  { name: 'Swirl', description: 'vegan, Lebensmittelfarbe', image: '/swirl.jpg' },
  { name: 'Haferkekse', description: 'vegan, Hafermilch, optional: Kaffee', image: '/haferkekse.jpg' },
  { name: 'Ausstecher', description: 'vegan, Mandeln', image: '/ausstecher.jpg' },
  { name: 'Bärentatzen', description: 'vegan, Schokolade, Mandeln', image: '/baerentatzen.jpg' },
  { name: 'Erdnussbrezeln', description: 'vegan, Erdnuss, Mandeln, Brezeln', image: '/ erdnussbrezeln.jpg' },
  { name: 'Marmeladenkekse', description: 'vegan, Mandeln, Marmelade', image: '/marmeladen.jpg' },
  { name: 'Zimtsterne', description: 'vegan, Mandeln', image: '/zimtsterne.jpg' },
]
</script>

<template>
  <h1>Snacks2Share</h1>
  <CContainer>
    <CRow>
      <CCol v-for="snack in snacks" :key="snack.name" sm="auto">
        <CCard>
          <CCardImage orientation="top" :src="snack.image" :alt="snack.name" />
          <CCardBody>
            <CCardTitle>{{ snack.name }}</CCardTitle>
            <CCardText>{{ snack.description }}</CCardText>
            <CButton>Rezept</CButton>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  </CContainer>
  
</template>

<style scoped></style>
