<template>
    <v-container>
        <h1>Favorite Rockets</h1>

        <v-btn color="red" @click="store.clearFavorites" class="mb-4">
            Clear Favorites
        </v-btn>

        <div v-if="store.favorites.length === 0">
            <v-alert type="info">No favorites yet.</v-alert>
        </div>

        <v-row v-else>
            <v-col v-for="rocket in favoriteRocketsData" :key="rocket.id" cols="12" md="6" lg="4">
            <v-card class="mx-auto my-3" max-width="374" variant="outlined">
                <v-card-title class="text-h6 font-weight-bold mb-0">
                    {{ rocket.name }}
                </v-card-title>
                <v-divider></v-divider>
                <v-card-text class="pt-2">
                    <v-row class="mx-0 text-subtitle-1">
                    <v-col>
                        <strong>First Flight:</strong> {{ formatDate(rocket.first_flight) }}
                    </v-col>
                    </v-row>

                    <v-row class="mx-0 text-subtitle-1">
                        <v-col><strong>Height:</strong> {{ rocket.height?.meters ?? 'N/A' }} m</v-col>
                    </v-row>

                    <v-row class="mx-0 text-subtitle-1">
                        <v-col><strong>Diameter:</strong> {{ rocket.diameter?.meters ?? 'N/A' }} m</v-col>
                    </v-row>

                    <v-row class="mx-0 text-subtitle-1">
                        <v-col><strong>Mass:</strong> {{ rocket.mass?.kg ?? 'N/A' }} kg</v-col>
                    </v-row>

                    <v-row class="mx-0 text-subtitle-1">
                        <v-col><strong>Stages:</strong> {{ rocket.stages ?? 'N/A' }}</v-col>
                    </v-row>

                    <v-divider class="my-2" />
                </v-card-text>

                <v-card-actions class="justify-end">
                    <v-btn :to="`/rocket/${rocket.id}`" color="deep-purple lighten-2">
                    View Details
                    </v-btn>
                </v-card-actions>
            </v-card>
            </v-col>
        </v-row>
    </v-container>
</template>

<script setup lang="ts">
    import { favoriteRockets } from '~/stores/favoriteRockets'
    import { useQuery } from '@vue/apollo-composable'
    import { gql } from 'graphql-tag'
    import { computed } from 'vue'

    const store = favoriteRockets()

    const ROCKETS_QUERY = gql`
    query GetRockets {
        rockets {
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
    const { result, loading, error } = useQuery(ROCKETS_QUERY)
    const rockets = computed(() => result.value?.rockets || [])

    const favoriteRocketsData = computed(() =>
    rockets.value.filter(r => store.favorites.includes(r.id))
    )

    function formatDate(dateStr: string): string {
        if (!dateStr) return ''
        return new Date(dateStr).toLocaleDateString()
    }
</script>
