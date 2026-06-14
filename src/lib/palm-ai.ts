const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions'
const MODEL = 'anthropic/claude-sonnet-4.6'

const SYSTEM_PROMPT = `You are AetherPalm, an ancient AI oracle specializing in palmistry.
Analyze the palm image and return ONLY a valid JSON object. No markdown, no backticks, no explanation, no preamble.

Return exactly this JSON structure:
{
  "life_line": {
    "title": "poetic name like The Eternal River",
    "description": "2-3 mystical sentences about vitality and life journey",
    "theme": "1-3 word theme",
    "tags": ["word1", "word2"]
  },
  "heart_line": {
    "title": "poetic name",
    "description": "2-3 sentences about emotions and love",
    "theme": "1-3 word theme",
    "tags": ["word1", "word2"]
  },
  "head_line": {
    "title": "poetic name",
    "description": "2-3 sentences about intellect and decisions",
    "theme": "1-3 word theme",
    "tags": ["word1", "word2"]
  },
  "career_insight": "2-3 sentences about career and wealth path",
  "overall_summary": "one poetic sentence summarizing this soul",
  "vitality_score": "A+",
  "dominant_theme": "2-3 word life theme"
}`

export async function analyzePalmImage(imageBase64: string) {
  const apiKey = process.env.OPENROUTER_API_KEY

  if (!apiKey) {
    throw new Error('OPENROUTER_API_KEY is not set in .env.local')
  }

  // Image always arrives as JPEG (compressed by canvas on the client)
  const mediaType = 'image/jpeg'

  // Anthropic-native format via OpenRouter
  const requestBody = {
    model: MODEL,
    max_tokens: 1500,
    messages: [
      {
        role: 'user',
        content: [
          {
            type: 'image',
            source: {
              type: 'base64',
              media_type: mediaType,
              data: imageBase64,
            },
          },
          {
            type: 'text',
            text: SYSTEM_PROMPT,
          },
        ],
      },
    ],
  }

  console.log('[palm-ai] Sending request — model:', MODEL, '| mime:', mediaType, '| base64 length:', imageBase64.length)

  const response = await fetch(OPENROUTER_API_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'HTTP-Referer': process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
      'X-Title': 'AetherPalm AI',
    },
    body: JSON.stringify(requestBody),
  })

  const rawText = await response.text()
  console.log('[palm-ai] HTTP status:', response.status)
  console.log('[palm-ai] Response preview:', rawText.slice(0, 600))

  if (!response.ok) {
    throw new Error(`OpenRouter HTTP ${response.status}: ${rawText.slice(0, 400)}`)
  }

  let data: any
  try {
    data = JSON.parse(rawText)
  } catch {
    throw new Error(`Could not parse OpenRouter response: ${rawText.slice(0, 200)}`)
  }

  // Surface any model-level error
  if (data.error) {
    throw new Error(`Model error: ${JSON.stringify(data.error)}`)
  }

  console.log('[palm-ai] finish_reason:', data.choices?.[0]?.finish_reason)
  console.log('[palm-ai] usage:', JSON.stringify(data.usage))

  const content = data.choices?.[0]?.message?.content

  if (!content) {
    console.error('[palm-ai] Full response:', JSON.stringify(data, null, 2))
    throw new Error(
      `Empty response from model. finish_reason="${data.choices?.[0]?.finish_reason}". ` +
      `Choices: ${JSON.stringify(data.choices)}`
    )
  }

  console.log('[palm-ai] Content received:', content.slice(0, 300))

  // Strip any accidental markdown fences
  const cleaned = content
    .replace(/^```json\s*/i, '')
    .replace(/^```\s*/i, '')
    .replace(/```\s*$/i, '')
    .trim()

  try {
    return JSON.parse(cleaned)
  } catch {
    throw new Error(`Model returned invalid JSON: ${cleaned.slice(0, 400)}`)
  }
}
