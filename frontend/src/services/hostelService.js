import apiClient from "../lib/apiClient";

export async function fetchHostelAnalytics() {
  const { data } = await apiClient.get("/hostels/analytics");
  return data.data;
}

export async function fetchHostels(filters = {}) {
  const { data } = await apiClient.get("/hostels", { params: filters });
  return data.data;
}

export async function createHostel(payload) {
  const { data } = await apiClient.post("/hostels", payload);
  return data.data;
}

export async function updateHostel(hostelId, payload) {
  const { data } = await apiClient.patch(`/hostels/${hostelId}`, payload);
  return data.data;
}

export async function assignWarden(hostelId, wardenId) {
  const { data } = await apiClient.patch(`/hostels/${hostelId}/assign-warden`, { wardenId });
  return data.data;
}

export async function fetchHostelDetails(hostelId) {
  const { data } = await apiClient.get(`/hostels/${hostelId}/details`);
  return data.data;
}

export async function fetchWardens() {
  const { data } = await apiClient.get("/wardens");
  return data.data;
}
