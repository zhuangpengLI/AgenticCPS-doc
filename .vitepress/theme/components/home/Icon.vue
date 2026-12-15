<script setup lang="ts">
const paths = {
  arrow: 'M4 12h16m-6-6 6 6-6 6',
  up: 'M12 20V4m-7 7 7-7 7 7',
  play: 'M21.5 12a9.5 9.5 0 1 1-19 0 9.5 9.5 0 1 1 19 0ZM10 8l6 4-6 4Z',
  spark: 'M10 3q0 9 9 9-9 0-9 9 0-9-9-9 9 0 9-9ZM19 2v6m-3-3h6m-3 12v4m-2-2h4',
  rocket:
    'M9 15 6 12Q10 3 21 3q0 11-9 15Zm-3-3H2l4-5h3m3 11v4l5-4v-3M6 17l-3 4 4-2m9-10a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  code: 'm8 6-6 6 6 6m8-12 6 6-6 6M14 3l-4 18',
  book: 'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14',
  tag: 'M3 3h9l10 10-9 9L3 12Zm5 5h.1',
  chat: 'M8 17H7l-4 3 1-5a8 8 0 1 1 13-9M21 18l1 4-4-2c-11 2-10-12-1-11a6 6 0 0 1 4 9ZM7 9h.1m4 0h.1m4 5h.1m4 0h.1',
  gift: 'M3 9h18v4H3ZM5 13v8h14v-8M12 9v12m0-12Q3 8 6 4t6 5q3-9 6-5t-6 5',
  check: 'm4 12 5 5L20 6',
  zoom: 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-7-3v6m-3-3h6m2 5 6 6',
  close: 'M5 5l14 14M19 5 5 19',
  screen: 'M2 4h20v13H2Zm10 13v4m-5 0h10',
  link: 'M9 15l6-6m-5-2 3-3a5 5 0 0 1 7 7l-3 3M7 10l-3 3a5 5 0 0 0 7 7l3-3',
  cart: 'M2 3h3l3 13h11l3-9H6m5 13a1 1 0 1 1-2 0 1 1 0 1 1 2 0m8 0a1 1 0 1 1-2 0 1 1 0 1 1 2 0',
  sync: 'M3 12A9 9 0 0 1 19 6l2 3m-6 0h6V3m0 9A9 9 0 0 1 5 18l-2-3m6 0H3v6',
  user: 'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 7 0 0 1 16 0',
  wallet: 'M20 8V5H5a2 2 0 0 0 0 4h16v12H5a2 2 0 0 1-2-2V7m18 6h-6v4h6',
  cash: 'M12 20V9m-5 1h10m-10 5h10m-5-6L6 3m6 6 6-6'
}
defineProps<{ name: keyof typeof paths }>()
</script>
<template>
  <svg
    class="ac-icon"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    stroke-width="1.8"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
  >
    <path :d="paths[name]" />
  </svg>
</template>
