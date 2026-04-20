import axios from 'axios';

// Fetch mock products to simulate jobs using dummyjson as requested
export const fetchMockJobs = async () => {
  try {
    const response = await axios.get('https://dummyjson.com/products?limit=10');
    // Map them into our job tracking model
    const mockJobs = response.data.products.map((product) => ({
      id: product.id.toString(),
      company: product.brand ? product.brand : 'Acme Corp',
      role: product.title,
      location: 'Remote',
      salary: product.price * 1000,
      platform: 'Auto-Imported',
      status: 'Applied',
      appliedDate: new Date().toISOString(),
      interviewDate: '',
      notes: product.description,
      bookmarked: false
    }));
    return mockJobs;
  } catch (error) {
    console.error('Error fetching mock jobs:', error);
    return [];
  }
};
