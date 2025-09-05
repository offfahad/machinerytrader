const API_BASE_URL = 'http://localhost:8080/api';

export const fetchCategories = async () => {
  const response = await fetch(`${API_BASE_URL}/equipment/categories`);
  return response.json();
};

export const fetchManufacturers = async (category) => {
  const url = category && category !== 'All Categories'
    ? `${API_BASE_URL}/equipment/manufacturers?category=${encodeURIComponent(category)}`
    : `${API_BASE_URL}/equipment/manufacturers`;
  
  const response = await fetch(url);
  return response.json();
};

export const fetchModels = async (category, manufacturers) => {
  let url = `${API_BASE_URL}/equipment/models`;
  const params = new URLSearchParams();

  if (category && category !== "All Categories") {
    params.append("category", category);
  }

  if (manufacturers) {
    const ids = Array.isArray(manufacturers) ? manufacturers : [manufacturers]; 
    ids.forEach((id) => params.append("manufacturers", id));
  }

  if (params.toString()) {
    url += `?${params.toString()}`;
  }

  const response = await fetch(url);
  return response.json();
};

export const fetchEquipment = async (filters = {}) => {
  const params = new URLSearchParams();
  
  Object.entries(filters).forEach(([key, value]) => {
    if (Array.isArray(value)) {
      value.forEach(v => params.append(key, v));
    } else if (value) {
      params.append(key, value);
    }
  });
  
  const url = params.toString()
    ? `${API_BASE_URL}/equipment?${params.toString()}`
    : `${API_BASE_URL}/equipment`;
  
  const response = await fetch(url);
  return response.json();
};

export const fetchEquipmentById = async (id) => {
  const response = await fetch(`${API_BASE_URL}/equipment/${id}`);
  return response.json();
};