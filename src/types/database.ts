export interface Medicine {
  id: string;
  name: string;
  generic_name: string;
  dosage: string;
  category: string;
}

export interface Pharmacy {
  id: string;
  name: string;
  chain: string;
  address: string;
  lat: number;
  lng: number;
  logo_url: string;
}

export interface Price {
  id: string;
  medicine_id: string;
  pharmacy_id: string;
  price: number;
  last_updated: string;
  medicine?: Medicine;
  pharmacy?: Pharmacy;
}

export interface Alert {
  id: string;
  email: string;
  medicine_id: string;
  target_price: number;
}
