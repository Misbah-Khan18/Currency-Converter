// // Base API URL for fetching exchange rates
const BASE_URL = "https://api.exchangerate-api.com/v4/latest/";

// Select DOM elements
const fromCurrency = document.getElementById("fromCurrency");
const toCurrency = document.getElementById("toCurrency");
const fromImg = document.getElementById("fromImg");
const toImg = document.getElementById("toImg");
const amountInput = document.getElementById("amountInput");
const exchangeMsg = document.getElementById("exchangeMsg");
const swapBtn = document.getElementById("swap");

// Populate dropdowns dynamically using countryList (from countryList.js)
for (let currCode in countryList) {
  const option1 = document.createElement("option");
  option1.value = currCode;
  option1.innerText = currCode;

  const option2 = option1.cloneNode(true);

  // Default selection
  if (currCode === "USD") option1.selected = true;
  if (currCode === "INR") option2.selected = true;

  fromCurrency.append(option1);
  toCurrency.append(option2);
}

// Function to update flag image when currency changes
function updateFlag(select, img) {
  const countryCode = countryList[select.value];
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

// Listen for currency change and update flags
fromCurrency.addEventListener("change", () => updateFlag(fromCurrency, fromImg));
toCurrency.addEventListener("change", () => updateFlag(toCurrency, toImg));

// Swap currencies when the swap icon is clicked
swapBtn.addEventListener("click", () => {
  const temp = fromCurrency.value;
  fromCurrency.value = toCurrency.value;
  toCurrency.value = temp;

  updateFlag(fromCurrency, fromImg);
  updateFlag(toCurrency, toImg);

  getExchangeRate(); // auto-update after swapping
});

// Function to fetch and display the exchange rate
async function getExchangeRate() {
  const from = fromCurrency.value;
  const to = toCurrency.value;
  const amount = parseFloat(amountInput.value) || 1;

  exchangeMsg.innerText = "Fetching exchange rate...";

  try {
    const response = await fetch(`${BASE_URL}${from}`);
    const data = await response.json();

    if (!data.rates[to]) {
      exchangeMsg.innerText = "Conversion not available for this currency pair.";
      return;
    }

    const rate = data.rates[to];
    const converted = (amount * rate).toFixed(2);

    exchangeMsg.innerText = `${amount} ${from} = ${converted} ${to}`;
  } catch (error) {
    exchangeMsg.innerText = "Error fetching data. Please try again.";
    console.error("Error:", error);
  }
}

// Handle form submission
document.getElementById("converterForm").addEventListener("submit", (e) => {
  e.preventDefault();
  getExchangeRate();
});

// Initial conversion display
getExchangeRate();
