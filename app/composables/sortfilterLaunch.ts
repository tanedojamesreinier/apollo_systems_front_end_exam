import { ref, computed, type Ref } from 'vue'

export interface Launch {
  id: string
  mission_name: string
  launch_date_unix: number
  rocket?: {
    rocket_name: string
  }
  launch_site?: {
    site_name?: string
    site_name_long?: string
  }
  details?: string
}


export function sortfilterLaunch(launchesRef: Ref<Launch[]>) {
  const yearFilter = ref<number | null>(null)
  const sortOrder = ref<'Asc' | 'Desc'>('Asc')

  const filtered = computed(() => {
    const items = launchesRef.value || []
    if (!yearFilter.value) return items
    return items.filter((l: Launch) => { // <- type declared here
      const year = new Date(l.launch_date_unix * 1000).getFullYear()
      return year === yearFilter.value
    })
  })

  const sorted = computed(() => {
    return [...filtered.value].sort((a: Launch, b: Launch) => {
      const A = a.launch_date_unix
      const B = b.launch_date_unix
      return sortOrder.value === 'Asc' ? A - B : B - A
    })
  })

  return {
    yearFilter,
    sortOrder,
    filteredLaunches: sorted
  }
}