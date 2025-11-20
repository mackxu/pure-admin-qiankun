<template>
  <div class="about">
    <h1 @click="onClick">This is an about page</h1>
  </div>
</template>

<script setup lang="ts">
function onClick() {
  window.microAppProps?.setGlobalState({ foo: true })
}
</script>

<style>
@media (min-width: 1024px) {
  .about {
    display: flex;
    align-items: center;
  }
}
</style>
