import { Hono } from "hono";
import { cors } from "hono/cors";

// 1. Cập nhật Env: Thêm PRICES (KV)
type Env = {
    AI: any;
    VECTORIZE: any;
    PRICES: KVNamespace;
    NEWS_API_KEY: string;
};

const app = new Hono<{ Bindings: Env }>();
app.use("/*", cors());

// --- API: LẤY GIÁ (Đọc từ Cache KV - Không lo bị chặn 429) ---
app.get("/api/prices", async (c) => {
    // Thay vì fetch trực tiếp, ta lấy từ kho KV
    const cachedPrices = await c.env.PRICES.get("LATEST_PRICES", "json");

    // Phòng hờ lúc mới deploy chưa có dữ liệu
    if (!cachedPrices) {
        return c.json({
            bitcoin: { usd: 64000, usd_24h_change: 0 },
            ethereum: { usd: 3400, usd_24h_change: 0 },
            solana: { usd: 140, usd_24h_change: 0 },
            status: "initializing",
        });
    }

    return c.json(cachedPrices);
});

// --- LOGIC AI (Giữ nguyên code RAG xịn xò của bạn) ---
async function queryAI(message: string, env: Env) {
    // 1. Tạo vector
    const embeddings = await env.AI.run("@cf/baai/bge-base-en-v1.5", {
        text: [message],
    });
    const vectors = embeddings.data[0];

    // 2. Tìm tin tức trong Vectorize
    const vectorQuery = await env.VECTORIZE.query(vectors, {
        topK: 3,
        returnMetadata: true,
    });

    const context = vectorQuery.matches
        .map((match: any) => `News: ${match.metadata?.text}`)
        .join("\n---\n");

    // 3. Hỏi Llama-3 với Context
    const systemPrompt = `You are a financial market analyst. 
  Use the following context to answer the user's question. 
  If the answer is not in the context, say you don't know but try to analyze based on general knowledge.
  
  Context:
  ${context}`;

    const response = await env.AI.run("@cf/meta/llama-3-8b-instruct", {
        messages: [
            { role: "system", content: systemPrompt },
            { role: "user", content: message },
        ],
    });

    return response.response || response;
}

// --- WEBSOCKET (Giữ nguyên) ---
app.get("/ws", (c) => {
    const upgradeHeader = c.req.header("Upgrade");
    if (upgradeHeader !== "websocket") {
        return c.text("Expected websocket", 426);
    }

    const pair = new WebSocketPair();
    const [client, server] = Object.values(pair);

    server.accept();

    server.addEventListener("message", async (event) => {
        try {
            const userMessage = event.data as string;
            const aiResponse = await queryAI(userMessage, c.env);
            server.send(JSON.stringify({ role: "assistant", content: aiResponse }));
        } catch (e) {
            console.error("Error processing message:", e);
            server.send(
                JSON.stringify({
                    role: "system",
                    content: "Error processing request.",
                }),
            );
        }
    });

    return new Response(null, { status: 101, webSocket: client });
});

// --- QUAN TRỌNG: XUẤT MODULE ĐÚNG CÁCH ---
export default {
    // 1. Xử lý các request từ người dùng (API, WebSocket) qua Hono
    fetch: app.fetch,

    // 2. Xử lý Cronjob (Chạy ngầm để lấy giá)
    async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
        console.log("⏰ Cronjob triggered: Updating prices...");

        try {
            // Server tự gọi CoinGecko (1 phút/lần)
            const response = await fetch(
                "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true",
                {
                    headers: { "User-Agent": "MarketSentinel/Worker" },
                },
            );

            if (response.ok) {
                const data = await response.json();
                // Lưu vào KV để API ở trên lấy ra dùng
                ctx.waitUntil(env.PRICES.put("LATEST_PRICES", JSON.stringify(data)));
                console.log("✅ Prices updated to KV successfully");
            } else {
                console.error("❌ CoinGecko error:", response.status);
            }
        } catch (e) {
            console.error("❌ Cronjob failed:", e);
        }
    },
};
