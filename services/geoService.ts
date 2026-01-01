
const BASE_URL = 'https://www.emsifa.com/api-wilayah-indonesia/api';

export const geoService = {
  getProvinces: async () => {
    const res = await fetch(`${BASE_URL}/provinces.json`);
    return res.json();
  },
  getRegencies: async (provinceId: string) => {
    const res = await fetch(`${BASE_URL}/regencies/${provinceId}.json`);
    return res.json();
  },
  getDistricts: async (regencyId: string) => {
    const res = await fetch(`${BASE_URL}/districts/${regencyId}.json`);
    return res.json();
  },
  getVillages: async (districtId: string) => {
    const res = await fetch(`${BASE_URL}/villages/${districtId}.json`);
    return res.json();
  },
  // Mencari kode pos berdasarkan nama desa dan kecamatan untuk akurasi
  getPostalCode: async (village: string, district: string): Promise<string | null> => {
    try {
      const query = `${village} ${district}`;
      const res = await fetch(`https://kodepos.vercel.app/?q=${encodeURIComponent(query)}`);
      const data = await res.json();
      
      if (data && data.status && data.data && data.data.length > 0) {
        // Mengambil kode pos dari hasil pertama yang paling relevan
        return data.data[0].postalcode;
      }
      return null;
    } catch (error) {
      console.error("Error fetching postal code:", error);
      return null;
    }
  }
};
