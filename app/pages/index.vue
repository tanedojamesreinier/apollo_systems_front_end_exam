<template>
  <v-container>
    <v-row>
		<v-col cols="12" md="6">
			<v-text-field v-model="searchQuery" label="Search Launches" clearable prepend-inner-icon="mdi-magnify"></v-text-field>
		</v-col>

		<v-col cols="12" md="3">
			<v-select v-model="yearFilter" :items="availableYears" label="Filter by Year" clearable></v-select>
		</v-col>

		<v-col cols="12" md="3">
			<v-select v-model="sortOrder" :items="['Asc', 'Desc']" label="Sort by Launch Date"></v-select>
		</v-col>
    </v-row>

    <div v-if="loading">
		<v-progress-circular indeterminate color="primary"></v-progress-circular>
    </div>

    <div v-else-if="error">
    	<v-alert type="error">Failed to load launches</v-alert>
    </div>

    <v-row v-else>
      	<v-col v-for="launch in searchedLaunches" :key="launch.id" cols="12" md="6" lg="4">
			<v-card class="d-flex flex-column justify-space-between h-100" variant="outlined" max-height="400px">
			<v-card-title class="d-flex justify-space-between align-center font-weight-bold">
				{{ launch.mission_name }}
				<v-btn icon @click="toggleFavorite(launch.rocket?.rocket?.id)">
					<v-icon :color="isFavorite(launch.rocket?.rocket?.id) ? 'red' : 'grey'">
						{{ isFavorite(launch.rocket?.rocket?.id) ? 'mdi-star' : 'mdi-star-outline' }}
					</v-icon>
				</v-btn>
			</v-card-title>

			<v-card-text class="overflow-y-auto">
				<v-row class="mx-0 text-subtitle-1">
					<v-col>
						<strong>Date:</strong> {{ formatDate(launch.launch_date_unix) }}
					</v-col>
				</v-row>

				<v-row class="mx-0 text-subtitle-1">
					<v-col>
						<strong>Launch Site:</strong>
						{{ launch.launch_site?.site_name ?? launch.launch_site?.site_name_long ?? 'No Launch Site Data' }}
					</v-col>
				</v-row>

				<v-row class="mx-0 text-subtitle-1">
					<v-col>
						<strong>Rocket:</strong> {{ launch.rocket?.rocket_name }}
					</v-col>
				</v-row>

				<v-divider class="my-2" />
				
				<div class="text-subtitle-2 text-truncate">
					{{ launch.details || 'No details available.' }}
				</div>
			</v-card-text>

				<v-card-actions class="justify-end">
					<v-btn color="deep-purple lighten-2" @click="openDialog(launch)">
						View Details
					</v-btn>
				</v-card-actions>
			</v-card>
		</v-col>
    </v-row>

	<v-dialog v-model="dialog" max-width="800px">
		<v-card class="h-100" rounded="lg">
			<v-card-title class="headline">{{ selectedLaunch?.mission_name }}</v-card-title>
			<v-card-text>
				<v-row>
					<v-col cols="12">
						<strong>Date:</strong> {{ formatDate(selectedLaunch?.launch_date_unix) }}
					</v-col>
					<v-col cols="12">
						<strong>Launch Site:</strong>
						{{ selectedLaunch?.launch_site?.site_name ?? selectedLaunch?.launch_site?.site_name_long ?? 'N/A' }}
					</v-col>
					<v-col cols="12">
						<strong>Rocket:</strong> {{ selectedLaunch?.rocket?.rocket_name }}
					</v-col>
					<v-col cols="12">
						<strong>Details:</strong>
						<p>{{ selectedLaunch?.details ?? 'No details available.' }}</p>
					</v-col>
				</v-row>
			</v-card-text>
		</v-card>
	</v-dialog>

  </v-container>
</template>

<script lang="ts" setup>
	import { ref, computed } from 'vue'
	import { useQuery } from '@vue/apollo-composable'
	import { gql } from 'graphql-tag'
	import { sortfilterLaunch } from '~/composables/sortfilterLaunch'
	import { favoriteRockets } from '~/stores/favoriteRockets'

	const LAUNCHES_QUERY = gql`
		query GetLaunches {
			launches {
				id
				mission_name
				launch_date_unix
				launch_site { site_name site_name_long }
				rocket { rocket_name rocket { id } }
				details
			}
		}
	`

	const { result, loading, error } = useQuery(LAUNCHES_QUERY)

	const searchQuery = ref('')

	const launches = computed(() => result.value?.launches || [])

	const { yearFilter, sortOrder, filteredLaunches } = sortfilterLaunch(launches)

	const searchedLaunches = computed(() => {
		const query = searchQuery.value.toLowerCase().trim()

		if (!query) return filteredLaunches.value

		return filteredLaunches.value.filter(launch => {
			const mission = launch.mission_name?.toLowerCase() || ''
			const rocket = launch.rocket?.rocket_name?.toLowerCase() || ''

			return (
				mission.includes(query) ||
				rocket.includes(query)
			)
		})
	})

	const availableYears = computed(() => {
		const years = launches.value.map(l => new Date(l.launch_date_unix * 1000).getFullYear())
		return Array.from(new Set(years)).sort((a, b) => b - a)
	})

	const store = favoriteRockets()

	function isFavorite(rocketId?: string) {
		if (!rocketId) return false
		return store.favorites.includes(rocketId)
	}

	function toggleFavorite(rocketId?: string) {
		if (!rocketId) return
		if (store.favorites.includes(rocketId)) store.removeFavorite(rocketId)
		else store.addFavorite(rocketId)
	}

	const dialog = ref(false)
	const selectedLaunch = ref<any>(null)

	function openDialog(launch: any) {
		selectedLaunch.value = launch
		dialog.value = true
	}

	function formatDate(unix?: number) {
		if (!unix) return ''
		return new Date(unix * 1000).toLocaleDateString()
	}
</script>

<style scoped>
	.text-truncate {
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}
</style>
