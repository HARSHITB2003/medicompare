import type { Medicine, Pharmacy, Price } from './types/database';

export const medicines: Medicine[] = [
  { id: '1', name: 'Paracetamol', generic_name: 'Paracetamol', dosage: '500mg', category: 'Painkillers' },
  { id: '2', name: 'Ibuprofen', generic_name: 'Ibuprofen', dosage: '200mg', category: 'Painkillers' },
  { id: '3', name: 'Nurofen', generic_name: 'Ibuprofen', dosage: '200mg', category: 'Painkillers' },
  { id: '4', name: 'Amoxicillin', generic_name: 'Amoxicillin', dosage: '500mg', category: 'Antibiotics' },
  { id: '5', name: 'Atorvastatin', generic_name: 'Atorvastatin', dosage: '20mg', category: 'Cholesterol' },
  { id: '6', name: 'Metformin', generic_name: 'Metformin', dosage: '500mg', category: 'Diabetes' },
  { id: '7', name: 'Loratadine', generic_name: 'Loratadine', dosage: '10mg', category: 'Antihistamines' },
  { id: '8', name: 'Cetirizine', generic_name: 'Cetirizine', dosage: '10mg', category: 'Antihistamines' },
  { id: '9', name: 'Amlodipine', generic_name: 'Amlodipine', dosage: '5mg', category: 'Blood Pressure' },
  { id: '10', name: 'Ramipril', generic_name: 'Ramipril', dosage: '5mg', category: 'Blood Pressure' },
];

export const pharmacies: Pharmacy[] = [
  { id: 'p1', name: 'Boots Liverpool Street', chain: 'Boots', address: 'Liverpool, UK', lat: 53.4084, lng: -2.9916, logo_url: 'https://placeholder.com/boots.png' },
  { id: 'p2', name: 'Superdrug Manchester Arndale', chain: 'Superdrug', address: 'Manchester, UK', lat: 53.4839, lng: -2.2446, logo_url: 'https://placeholder.com/superdrug.png' },
  { id: 'p3', name: 'Lloyds Pharmacy Salford', chain: 'Lloyds Pharmacy', address: 'Salford, UK', lat: 53.4875, lng: -2.2901, logo_url: 'https://placeholder.com/lloyds.png' },
  { id: 'p4', name: 'Well Pharmacy Liverpool', chain: 'Well Pharmacy', address: 'Liverpool, UK', lat: 53.4000, lng: -2.9833, logo_url: 'https://placeholder.com/well.png' },
  { id: 'p5', name: 'Tesco Pharmacy Manchester', chain: 'Tesco Pharmacy', address: 'Manchester, UK', lat: 53.4700, lng: -2.2300, logo_url: 'https://placeholder.com/tesco.png' },
  { id: 'p6', name: 'Independent Pharmacy Liverpool', chain: 'Independent', address: 'Liverpool, UK', lat: 53.4150, lng: -2.9700, logo_url: 'https://placeholder.com/independent.png' },
];

// Generate some realistic price data
export const prices: Price[] = medicines.flatMap(m => 
  pharmacies.map((p, idx) => ({
    id: `pr-${m.id}-${p.id}`,
    medicine_id: m.id,
    pharmacy_id: p.id,
    price: parseFloat((Math.random() * (15 - 2) + 2).toFixed(2)),
    last_updated: new Date().toISOString(),
    medicine: m,
    pharmacy: p
  }))
);
