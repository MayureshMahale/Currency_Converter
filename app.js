const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromCurr = document.querySelector(".from select");
const toCurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
const swap = document.querySelector(".swap");

/* Populate dropdowns */
for (let select of dropdowns) {
  for (let curr in countryList) {
    let option = document.createElement("option");
    option.value = curr;
    option.innerText = curr;

    if (select.name === "from" && curr === "INR") option.selected = true;
    if (select.name === "to" && curr === "USD") option.selected = true;

    select.append(option);
  }

  select.addEventListener("change", (e) => {
    updateFlag(e.target);
    updateExchangeRate();
  });
}

/* Update flag */
function updateFlag(element) {
  let countryCode = countryList[element.value];
  let img = element.parentElement.querySelector("img");
  img.src = `https://flagsapi.com/${countryCode}/flat/64.png`;
}

/* 🔥 MAIN WORKING FUNCTION */
async function updateExchangeRate() {
  const amount = document.querySelector(".amount input").value || 1;

  try {
    const res = await fetch("https://open.er-api.com/v6/latest/USD");
    const data = await res.json();

    const rates = data.rates;
    const from = fromCurr.value;
    const to = toCurr.value;

    const amountInUSD = amount / rates[from];
    const finalAmount = (amountInUSD * rates[to]).toFixed(2);

    msg.innerText = `${amount} ${from} = ${finalAmount} ${to}`;
  } catch (error) {
    msg.innerText = "Error fetching data";
  }
}

/* Swap */
swap.addEventListener("click", () => {
  let temp = fromCurr.value;
  fromCurr.value = toCurr.value;
  toCurr.value = temp;

  updateFlag(fromCurr);
  updateFlag(toCurr);
  updateExchangeRate();
});

/* Button */
btn.addEventListener("click", (e) => {
  e.preventDefault();
  updateExchangeRate();
});


window.addEventListener("load", updateExchangeRate);
