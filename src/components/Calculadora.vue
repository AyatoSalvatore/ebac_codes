<script setup>
    import { reactive, computed } from 'vue';
    import Numero from './Numero.vue';
    import Select from './Select.vue';
    import Resultado from './Resultado.vue';

    const calculo = reactive({
        numero1: 0,
        numero2: 0,
        operacao: '+'
    })

    const resultado = computed(() => {
        switch (calculo.operacao) {
            case '+':
                return calculo.numero1 + calculo.numero2
            case '-':
                return  calculo.numero1 - calculo.numero2
            case '*':
                return  calculo.numero1 * calculo.numero2
            case '/':
                return  calculo.numero2 !== 0
                ? (calculo.numero1 / calculo.numero2).toFixed(2)
                : 'Erro: você está dividindo por 0'
            default:
                return 0
        }
    })
</script>

<template>
    <div class="calculadora">
        <h1 class="text-center mb-4">Calculadora Aritimética</h1>

        <Numero :modelValue="calculo.numero1" @update:modelValue="val => calculo.numero1 = val" placeholder="Digite um número" />
        <Numero :modelValue="calculo.numero2" @update:modelValue="val => calculo.numero2 = val" placeholder="Digite um número" /><br />
        <Select :modelValue="calculo.operacao" @update:modelValue="val => calculo.operacao = val" />
        <Resultado :resultado="resultado" />
    </div>
</template>

<style scoped>
    .calculadora {
        max-width: 500px;
        margin: 16rem auto;
        padding: 1rem;
    }
</style>