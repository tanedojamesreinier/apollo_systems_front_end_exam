import { createVuetify } from 'vuetify'
import * as labs from 'vuetify/labs/components'
import * as directives from 'vuetify/directives'
import 'vuetify/styles'
// Use this if you want only icons used by Vuetify components internally should be imported
// import { aliases, mdi } from 'vuetify/iconsets/mdi-svg'
import '@mdi/font/css/materialdesignicons.css' // Ensure you are using css-loader
export default defineNuxtPlugin((nuxtApp) => {
	const vuetify = createVuetify({
		components: { ...labs },
		// Refer to https://vuetifyjs.com/en/features/icon-fonts/
		// icons: { defaultSet: 'mdi', aliases, sets: { mdi } },
		ssr: true,
		directives,
		theme: {
			defaultTheme: 'light',
			themes: {
				light: {
					dark: false,
					colors: {
						primary: '#6200ee',
						secondary: '#03dac6',
						background: '#f5f5f5',
						surface: '#ffffff',
						error: '#b00020',
					},
				},
				dark: {
					dark: true,
					colors: {
						primary: '#6200ee',
						secondary: '#03dac6',
						background: '#121212',
						surface: '#1e1e1e',
						error: '#cf6679',
					},
				},
			},
		},
	})
	nuxtApp.vueApp.use(vuetify)
})
