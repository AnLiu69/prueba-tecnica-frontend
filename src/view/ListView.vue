<script setup>
import { onMounted } from 'vue';
import CardArticleComponent from '../components/CardArticleComponent.vue';
import { useArticleStore } from '../store/article';
import { RouterLink} from 'vue-router';

const articleStore = useArticleStore();

onMounted(() => {
    articleStore.getArticles();
})


</script>

<template>
    <div class="list_container">
        <CardArticleComponent 
            v-for="article in articleStore.articles"
            :key="article.id"
            :id="article.id"
            :name="article.title"
            :detail="article.body"
        />
    </div>
</template>

<style scoped>
    .list_container{
        display: flex;
        justify-content: center;
        align-items: center;
        flex-direction: column;
        gap: 20px;
    }
</style>