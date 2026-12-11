document.addEventListener('DOMContentLoaded', () => {
  Chart.defaults.font.family = "'Inter', sans-serif";
  Chart.defaults.color = '#475569';

  // 1. Gráfico Comparativo de Mix de Ingresos (2026 vs 2028)
  const ctxRev = document.getElementById('chartRevenueMix');
  if (ctxRev) {
    new Chart(ctxRev, {
      type: 'bar',
      data: {
        labels: STRATEGY_DATA.revenueMix.labels,
        datasets: [
          {
            label: 'Situación Actual 2026 (%)',
            data: STRATEGY_DATA.revenueMix.current2026,
            backgroundColor: '#94a3b8',
            borderRadius: 6
          },
          {
            label: 'Meta Estratégica 2028 (%)',
            data: STRATEGY_DATA.revenueMix.target2028,
            backgroundColor: '#11543f',
            borderRadius: 6
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } },
        scales: { y: { beginAtZero: true, max: 100 } }
      }
    });
  }

  // 2. Gráfico de Capacidad Instalada de Planta (Arequipa)
  const ctxCap = document.getElementById('chartPlantCapacity');
  if (ctxCap) {
    new Chart(ctxCap, {
      type: 'doughnut',
      data: {
        labels: STRATEGY_DATA.plantCapacity.labels,
        datasets: [{
          data: STRATEGY_DATA.plantCapacity.values,
          backgroundColor: ['#0b3b2c', '#d99b26'],
          borderWidth: 2,
          borderColor: '#ffffff'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '65%',
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  // 3. Radar de las 5 Fuerzas de Porter
  const ctxPorter = document.getElementById('chartPorterRadar');
  if (ctxPorter) {
    new Chart(ctxPorter, {
      type: 'radar',
      data: {
        labels: STRATEGY_DATA.porterForces.labels,
        datasets: [{
          label: 'Intensidad Competitiva (Escala 1-5)',
          data: STRATEGY_DATA.porterForces.scores,
          backgroundColor: 'rgba(17, 84, 63, 0.2)',
          borderColor: '#11543f',
          pointBackgroundColor: '#d99b26',
          pointRadius: 5
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          r: { min: 0, max: 5, ticks: { stepSize: 1 } }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  // 4. Matriz Ponderada de Selección de Mercados
  const ctxMarket = document.getElementById('chartMarketSelection');
  if (ctxMarket) {
    new Chart(ctxMarket, {
      type: 'bar',
      data: {
        labels: STRATEGY_DATA.marketSelection.countries,
        datasets: [{
          label: 'Puntaje Ponderado (Máx 5.00)',
          data: STRATEGY_DATA.marketSelection.scores,
          backgroundColor: ['#16a34a', '#64748b', '#94a3b8'],
          borderRadius: 8
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: { x: { beginAtZero: true, max: 5 } },
        plugins: { legend: { display: false } }
      }
    });
  }

  // 5. Proyección de Crecimiento Mercado Alemán (CAGR 5.29%)
  const ctxGermany = document.getElementById('chartGermanyGrowth');
  if (ctxGermany) {
    new Chart(ctxGermany, {
      type: 'line',
      data: {
        labels: STRATEGY_DATA.germanyGrowth.years,
        datasets: [{
          label: 'Tamaño Mercado Barras Alemania (USD Millones)',
          data: STRATEGY_DATA.germanyGrowth.valuesUSD,
          borderColor: '#d99b26',
          backgroundColor: 'rgba(217, 155, 38, 0.15)',
          fill: true,
          tension: 0.35,
          pointRadius: 5,
          pointBackgroundColor: '#0b3b2c'
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { position: 'bottom' } }
      }
    });
  }

  // 6. Distribución del Presupuesto (USD 90,000)
  const ctxBudget = document.getElementById('chartBudget');
  if (ctxBudget) {
    new Chart(ctxBudget, {
      type: 'doughnut',
      data: {
        labels: STRATEGY_DATA.budgetAllocation.labels,
        datasets: [{
          data: STRATEGY_DATA.budgetAllocation.amounts,
          backgroundColor: [
            '#0b3b2c', '#198754', '#d99b26', '#2563eb', '#7c3aed', '#0891b2', '#64748b'
          ]
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'right', labels: { boxWidth: 12, font: { size: 11 } } }
        }
      }
    });
  }
});