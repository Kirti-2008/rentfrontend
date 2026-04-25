import axios from 'axios'

const API_URL = 'https://rent-model-training.onrender.com/recommend'

/**
 * Fetch flat recommendations from the ML model.
 * @param {Object} formData
 * @returns {Promise<Array>} list of flat objects
 */
export async function fetchRecommendations(formData) {
  const payload = {
    city:       formData.city,
    beds:       Number(formData.beds),
    max_rent:   Number(formData.max_rent),
    locality:   formData.locality,
    furnishing: formData.furnishing,
    bathrooms:  Number(formData.bathrooms),
    balconies:  Number(formData.balconies),
    area:       Number(formData.area),
    top_n:      Number(formData.top_n) || 20,
  }

  const response = await axios.post(API_URL, payload, {
    headers: { 'Content-Type': 'application/json' },
    timeout: 30000, // 30s – Render free tier can be cold
  })

  // API returns { flats: [...] }
  return response.data.flats || response.data || []
}
