/** @type {import('tailwindcss').Config} */
export default {
	content: ["./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}"],
	theme: {
	  screens: {
		sm: "640px",
		md: "768px",
		lg: "1024px",
		xl: "1280px",
		"2xl": "1536px",
	  },
	  colors: {
		primary: "#cdbe78",
		black: "#000000",
		white: "#FFFFFF",
		gray: "#0D0C22",
		stone: "#231F20",
		lime: "#cdbe78",
		zinc: {
		  100: "#F3F3F3",
		  200: "#E8E8EA",
		  300: "#D4D4D8",
		  400: "#9CA3AF",
		  500: "#6B7280",
		  600: "#5F6470",
		  700: "#434856",
		  800: "#292A32",
		  900: "#191A23",
		},
	  },
	  boxShadow:{
        'card':'0px 5px 0px 0px #191A23'
      },
	  extend: {
		fontFamily: {
			Manrope: ["Manrope", "sans-serif"],
			SpaceGrotesk: ["Space Grotesk", "sans-serif"],
			Mono: ["IBM Plex Mono", "monospace"],
		},
	  },
	},
  };
