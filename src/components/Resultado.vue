<script setup>
    defineProps({ resultado: [Number, String] })
</script>

<template>
    <p class="text-center"><strong>{{ resultado }}</strong></p>
</template>