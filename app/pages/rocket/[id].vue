<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="8">
        <v-card outlined rounded="lg" elevation="4" class="pa-6">
          <v-card-title class="display-1 font-weight-bold">
            {{ rocket?.name }}
          </v-card-title>
          <v-card-text>
            <v-typography variant="h6" class="mb-6">
              {{ rocket?.description }}
            </v-typography>
            <v-divider class="my-6" />
            <v-row dense>
              <v-col cols="12" sm="6">
                <strong class="subtitle-1">First Flight:</strong>
                <div class="body-1">{{ formatDate(rocket?.first_flight) }}</div>
              </v-col>
              <v-col cols="12" sm="6">
                <strong class="subtitle-1">Height:</strong>
                <div class="body-1">{{ rocket?.height?.meters ?? 'N/A' }} m</div>
              </v-col>
              <v-col cols="12" sm="6">
                <strong class="subtitle-1">Diameter:</strong>
                <div class="body-1">{{ rocket?.diameter?.meters ?? 'N/A' }} m</div>
              </v-col>
              <v-col cols="12" sm="6">
                <strong class="subtitle-1">Mass:</strong>
                <div class="body-1">{{ rocket?.mass?.kg ?? 'N/A' }} kg</div>
              </v-col>
              <v-col cols="12" sm="6">
                <strong class="subtitle-1">Stages:</strong>
                <div class="body-1">{{ rocket?.stages ?? 'N/A' }}</div>
              </v-col>
            </v-row>
          </v-card-text>
          <v-card-actions class="justify-end">
            <v-btn color="deep-purple lighten-2" :to="'/rockets'" large>
              Back to Rockets
            </v-btn>
          </v-card-actions>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup lang="ts">
  import { useRoute } from 'vue-router'
  import { useQuery } from '@vue/apollo-composable'
  import { gql } from 'graphql-tag'
  import { computed } from 'vue'

  const route = useRoute()
  const id = route.params.id

  const GET_ROCKET = gql`
    query ($id: ID!) {
      rocket(id: $id) {
        id
        name
        description
        first_flight
        height { meters }
        diameter { meters }
        mass { kg }
        stages
      }
    }
  `

  const { result, loading, error } = useQuery(GET_ROCKET, { id })

  const rocket = computed(() => result.value?.rocket)

  function formatDate(dateStr: string) {
    return dateStr ? new Date(dateStr).toLocaleDateString() : 'N/A'
  }
</script>
