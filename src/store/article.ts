import axios from "axios";
import { defineStore } from "pinia";
import { ref } from "vue";
import type { ArticleAPIResponse } from "../interfaces/articleApiRespones";

const API_URL = import.meta.env.VITE_API_URL;

export const useArticleStore = defineStore("article", () =>{

    const articles = ref<ArticleAPIResponse | null>(null);
    const article = ref<ArticleAPIResponse | null>(null);

    const getArticles = async() => {
        const response = await axios.get(API_URL);
        const data = response.data;

        articles.value = data.slice(0, 10);
    }

    const getArticle = async (id: number) => {
        const response = await axios.get(API_URL, {
            params:{
                id: id
            }
        })
        const data = response.data;
        console.log(data)
        article.value = data[0];
    }



    return{
        articles,
        article,

        getArticles,
        getArticle
    }
})