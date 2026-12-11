// Datos estructurados extraídos directamente del Informe Final (Andean Superfoods S.A.C.)
const STRATEGY_DATA = {
  revenueMix: {
    labels: ['Perú (Canal Moderno NSE A/B)', 'Chile (Exportación Indirecta)', 'Alemania (Exportación Directa)'],
    current2026: [90, 10, 0],
    target2028: [75, 0, 25]
  },
  plantCapacity: {
    labels: ['Capacidad Utilizada (62%)', 'Capacidad Ociosa Disponible (38%)'],
    values: [62, 38]
  },
  porterForces: {
    labels: [
      'Rivalidad Competidores',
      'Poder de Clientes (Retail)',
      'Nuevos Competidores',
      'Productos Sustitutos',
      'Poder de Proveedores'
    ],
    scores: [5.0, 4.8, 4.5, 3.8, 3.0] // Representación numérica de Elevada, Alto, Alta, Medio-Alto, Medio
  },
  marketSelection: {
    countries: ['Alemania (Seleccionado)', 'Países Bajos', 'España'],
    scores: [4.83, 3.78, 3.33]
  },
  germanyGrowth: {
    years: ['2024 (Base)', '2025 (Est.)', '2026 (Est.)', '2027 (Piloto)', '2028 (Meta)', '2029 (Proy.)'],
    valuesUSD: [336.04, 353.82, 372.53, 392.24, 412.99, 434.85] // CAGR 5.29% (Research & Markets)
  },
  budgetAllocation: {
    labels: [
      'Promoción & Feria BIOFACH ($25k)',
      'Talento Humano ComEx ($18k)',
      'Empaque Compostable QR ($12k)',
      'Embarque Piloto CIF ($10k)',
      'ERP ComEx & Legal UE ($13k)',
      'EU Organic & LUCID ($8k)',
      'Coberturas Forwards FX ($4k)'
    ],
    amounts: [25000, 18000, 12000, 10000, 13000, 8000, 4000] // Suma = USD 90,000
  }
};