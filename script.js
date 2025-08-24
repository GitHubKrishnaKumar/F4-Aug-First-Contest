let cryptoData = [];
let filteredData = [];
let url= "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false";

// Data Fetch  .then
function fetchDataWithThen() {
  fetch(url)
    .then(res => res.json())
    .then(data => {
      cryptoData = data;
      renderTable(data);
    })
    .catch(err => console.error("Error fetching data:", err));
}

// Data Fetch  async/await
async function fetchCryptoData() {
  try {
    const res = await fetch(url);
    const data = await res.json();
    cryptoData = data;
    filteredData = [...cryptoData];
    renderTable(filteredData);
  } catch (err) {
    console.error("Fetch error:", err);
  }
}


function renderTable(data) {
  const tbody = document.querySelector("#cryptoTable tbody");
  tbody.innerHTML = "";

  data.forEach(coin => {
    const row = `
      <tr>
        <td><img src="${coin.image}" width="20" alt="${coin.name} logo" /> ${coin.name}</td>
        <td>${coin.symbol.toUpperCase()}</td>
        <td>$${coin.current_price}</td>
        <td>$${coin.total_volume.toLocaleString()}</td>
        <td class="${coin.price_change_percentage_24h >= 0 ? 'green' : 'red'}">
          ${coin.price_change_percentage_24h.toFixed(2)}%
        </td>
        <td>$${coin.market_cap.toLocaleString()}</td>
      </tr>
    `;
    tbody.insertAdjacentHTML("beforeend", row);
  });
}

// searching data using input box
document.getElementById("search").addEventListener("input", (e) => {
  const query = e.target.value.toLowerCase();
  filteredData = cryptoData.filter(coin =>
    coin.name.toLowerCase().includes(query) ||
    coin.symbol.toLowerCase().includes(query)
  );
  renderTable(filteredData);
});

// Sort by Market Cap 
document.getElementById("sortMarketCap").addEventListener("click", () => {
  const sorted = [...filteredData].sort((a, b) => b.market_cap - a.market_cap);
  renderTable(sorted);
});

// Sort by % Change
document.getElementById("sortPercentage").addEventListener("click", () => {
  const sorted = [...filteredData].sort((a, b) =>
    b.price_change_percentage_24h - a.price_change_percentage_24h
  );
  renderTable(sorted);
});


fetchCryptoData();