import { Hono } from 'hono'
import { cors } from 'hono/cors'

// Định nghĩa kiểu cho biến môi trường
type Env = {
  AI: any;
  VECTORIZE: any;
  NEWS_API_KEY: string;
}

const app = new Hono<{ Bindings: Env }>()

app.use('/*', cors())

// API endpoint: Lấy giá crypto hiện tại
app.get('/api/prices', async (c) => {
  const response = await fetch('https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,solana&vs_currencies=usd&include_24hr_change=true')
  const data = await response.json()
  return c.json(data)
})

// Hàm xử lý AI riêng biệt
async function queryAI(message: string, env: Env) {
  const response = await env.AI.run('@cf/meta/llama-3-8b-instruct', {
    messages: [
      { role: 'system', content: 'You are a market analysis assistant.' },
      { role: 'user', content: message }
    ]
  })
  // Lưu ý: Tùy model mà response có thể khác nhau, thường là response hoặc result.response
  return response.response || response
}

// WebSocket endpoint cho chat
app.get('/ws', (c) => {
  const upgradeHeader = c.req.header('Upgrade')
  if (upgradeHeader !== 'websocket') {
    return c.text('Expected websocket', 426)
  }

  const pair = new WebSocketPair()
  const [client, server] = Object.values(pair)

  server.accept()

  server.addEventListener('message', async (event) => {
    try {
      // Ép kiểu dữ liệu nhận được thành string
      const userMessage = event.data as string

      // <SỬA LỖI>: Truyền thêm c.env vào hàm queryAI
      const aiResponse = await queryAI(userMessage, c.env)

      server.send(JSON.stringify({ role: 'assistant', content: aiResponse }))
    } catch (e) {
      console.error("Error processing message:", e)
      server.send(JSON.stringify({ role: 'system', content: "Error processing your request." }))
    }
  })

  return new Response(null, { status: 101, webSocket: client })
})

export default app