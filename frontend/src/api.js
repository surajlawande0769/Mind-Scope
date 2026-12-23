import axios from 'axios'
const BASE = import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
export async function predict(payload) {
  try {
    const { data } = await axios.post(`${BASE}/predict`, payload, { timeout: 60000 })
    const score = data?.predicted_mental_health_score
    if (typeof score !== 'number') throw new Error('The server sent an unexpected response.')
    return score
  } catch (e) {
    if (e.response?.status === 422) throw new Error('The server rejected an input. Check your answers.')
    if (e.response) throw new Error(`Server error ${e.response.status}. Check the backend terminal.`)
    if (e.request) throw new Error('Cannot reach the server. Is the FastAPI backend running?')
    throw e
  }
}
