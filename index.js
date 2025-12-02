require("dotenv").config();
const axios = require("axios");

async function getNews() {
    try {
        const apiKey = process.env.NEWS_API_KEY;
        const url = `https://newsapi.org/v2/top-headlines?country=us&apiKey=${apiKey}`;

        const response = await axios.get(url);
        const articles = response.data.articles;

        console.log("\n📰 Latest News Headlines:\n");

        articles.forEach((article, index) => {
            console.log(`${index + 1}. ${article.title}`);
        });

    } catch (error) {
        console.log("Error fetching news:", error.message);
    }
}

getNews();
