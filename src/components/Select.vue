<script setup>
    defineProps({ modelValue: String })
    const emit = defineEmits(['update:modelValue'])
</script>

<template>
    <select class="text-center mt-3 mb-3 " :value="modelValue" @change="event => emit('update:modelValue', event.target.value)">
        <option value="+">+</option>
        <option value="-">-</option>
        <option value="*">*</option>
        <option value="/">/</option>
    </select>
</template>