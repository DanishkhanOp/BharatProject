import axios from "axios";

const BASE_URL = "http://localhost:5000/api";

export async function getDistrictPerformance(district) {
  const res = await axios.get(`${BASE_URL}/district/${district}`);
  return res.data;
}
