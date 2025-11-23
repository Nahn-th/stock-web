// 1. Định nghĩa các Interface cần thiết
interface Env {
 NEWS_API_KEY: string;
 AI: any;
 VECTORIZE: any;
}

interface Article {
 title: string;
 description: string;
 url: string;
}

interface NewsResponse {
 articles: Article[];
}

export async function scheduled(event: ScheduledEvent, env: Env) {
 // 1. Fetch tin tức từ News API
 const news = await fetch(`https://newsapi.org/v2/everything?q=bitcoin&apiKey=${env.NEWS_API_KEY}`)

 // <SỬA LỖI>: Ép kiểu kết quả trả về thành NewsResponse
 const articles = await news.json() as NewsResponse

 // Kiểm tra xem có bài viết nào không
 if (!articles.articles) return;

 // 2. Chuyển thành vector
 for (const article of articles.articles) {
  // Bỏ qua nếu không có tiêu đề hoặc mô tả
  if (!article.title || !article.description) continue;

  const embedding = await env.AI.run('@cf/baai/bge-base-en-v1.5', {
   text: article.title + ' ' + article.description
  })

  // 3. Lưu vào Vectorize
  await env.VECTORIZE.upsert([{
   id: article.url,
   values: embedding.data[0],
   metadata: { title: article.title, url: article.url }
  }])
 }
}