<script setup>
import { useRoute } from 'vue-router';
import { useArticleStore } from '../store/article';
import { onMounted } from 'vue';

const articleStore = useArticleStore();
const router = useRoute();
const articleId = router.params.articleId;
articleStore.getArticle(articleId);
</script>

<template>

    <div v-if="articleStore.article" class="detail-container">
        <h1 class="detail-container__header">DETALLE DE ARTÍCULO #{{articleId}}</h1>
        <h2 class="detail-container__titulo">Título: {{ articleStore.article.title }}</h2>
        <p class="detail-container__detail">Descripción: {{ articleStore.article.body }}</p>
        <h6 class="detail-container__footer">by: User {{ articleStore.article.userId }}</h6>
    </div>
    <p v-else class="loader">Cargando...</p>

</template>

<style scoped>
.detail-container {
    display: flex;
    justify-content: center;
    align-items: center;
    flex-direction: column;
    gap: 20px;
    max-width: 800px;
    margin: 40px auto; 
    padding: 40px;
    background-color: #ffffff;
    border: 1px solid #4f46e5;
    border-radius: 8px;
    font-family: sans-serif; 
}

.detail-container__header {
    font-size: 14px;
    color: #4f46e5;
    letter-spacing: 1px;
    border-bottom: 1px solid #c4c2e2;
    width: 100%;
}

.detail-container__titulo {
    font-size: 28px;
    color: #333333;
    font-weight: 700;
    line-height: 1.3;
}

.detail-container__detail {
    font-size: 18px;
    color: #555555;
}

.detail-container__footer {
    font-size: 14px;
    color: #4f46e5;
    text-align: right;
    font-style: italic;
    width: 100%;
}

.loader {
    text-align: center;
    font-size: 25px;
    color: #666666;
}
</style>