let videoGames = [];

async function loadSalesData() {
  const response = await fetch("vgsales.json");
  videoGames = await response.json();

  const salesByPlatform = {};
  const salesByGenre = {};
  const salesByYear = {};

  const salesByRegion = {
    "North America": 0,
    Europe: 0,
    Japan: 0,
    "Other Regions": 0,
  };

  videoGames.forEach(function (game) {
    const platform = game.Platform;
    const genre = game.Genre;
    const releaseYear = game.Year;
    const globalSales = game.Global_Sales;

    salesByPlatform[platform] = (salesByPlatform[platform] || 0) + globalSales;
    salesByGenre[genre] = (salesByGenre[genre] || 0) + globalSales;

    if (releaseYear !== "N/A") {
      salesByYear[releaseYear] = (salesByYear[releaseYear] || 0) + globalSales;
    }

    salesByRegion["North America"] += game.NA_Sales;
    salesByRegion["Europe"] += game.EU_Sales;
    salesByRegion["Japan"] += game.JP_Sales;
    salesByRegion["Other Regions"] += game.Other_Sales;
  });

  new Chart(document.querySelector("#platform-chart"), {
    type: "bar",
    data: {
      labels: Object.keys(salesByPlatform),
      datasets: [
        {
          label: "Global Sales (Millions)",
          data: Object.values(salesByPlatform),
          backgroundColor: "#007cba",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });

  new Chart(document.querySelector("#genre-chart"), {
    type: "bar",
    data: {
      labels: Object.keys(salesByGenre),
      datasets: [
        {
          label: "Global Sales (Millions)",
          data: Object.values(salesByGenre),
          backgroundColor: "#007cba",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });

  new Chart(document.querySelector("#year-chart"), {
    type: "line",
    data: {
      labels: Object.keys(salesByYear),
      datasets: [
        {
          label: "Global Sales (Millions)",
          data: Object.values(salesByYear),
          backgroundColor: "#007cba",
          borderColor: "#007cba",
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });

  new Chart(document.querySelector("#region-chart"), {
    type: "pie",
    data: {
      labels: Object.keys(salesByRegion),
      datasets: [
        {
          data: Object.values(salesByRegion),
          backgroundColor: ["#007cba", "#28a745", "#ffc107", "#dc3545"],
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
    },
  });
}

loadSalesData();
