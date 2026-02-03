<script setup lang="ts">
import { RouterLink } from 'vue-router';

defineProps<{
    id: number,
    name: string,
    detail: string
}>()
</script>

<template>
    <div class="card-container">
        <h2 class="card-container__titulo">Nombre del artículo: {{ $props.name }}</h2>
        <p class="card-container__detail" v-if="$props.detail.includes('\n')">Breve descripción: {{
            $props.detail.split("\n")[0] }}</p>
        <p class="card-container__detail" v-else>Breve descripción: {{ $props.detail }}</p>
        <RouterLink :to="{ name: 'Detalle', params: { articleId: $props.id } }" class="card-container__button">
            Detalle
        </RouterLink>
    </div>
</template>

<style scoped>
.card-container {
    background-color: #ffffff;
    border: 1px solid #e5e7eb;
    border-radius: 12px;
    padding: 20px;
    transition: all 0.3s ease;
    display: flex;
    flex-direction: column;
    gap: 10px;
    min-width: 300px;
    width: 100%;
    height: 100%;
}

.card-container:hover {
    transform: translateY(-5px);
    background-color: #ddddff;
}


.card-container__titulo {
    font-weight: 600;
    align-self: flex-start;
    color: #1f2937;

}

.card-container__detail {
    align-self: flex-start;
    color: #6b7280;
}

.card-container__button {
    padding: 8px 16px;
    background-color: #4f46e5;
    color: white;
    border-radius: 6px;
    font-weight: 500;
    transition: background-color 0.2s;
    align-self: flex-end;
}

.card-container__button:hover {
    background-color: #4338ca;
}
</style>