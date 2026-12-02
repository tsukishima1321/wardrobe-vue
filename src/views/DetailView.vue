<script setup lang="ts">
import Detail from '../components/Detail.vue'

</script>

<template>
  <Detail :key="String($route.params.src)" />
</template>

<style></style>
