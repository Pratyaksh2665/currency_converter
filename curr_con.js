const base_url = "https://open.er-api.com/v6/latest";

const dropdowns = document.querySelectorAll(".dropdown select");

const fromcurrency = document.querySelector(".From select");
const tocurrency = document.querySelector(".To select");
const msg = document.querySelector(".msg");
const btn = document.querySelector(".btn");

for (let select of dropdowns) {
  select.innerHTML = "";

  for (let currcode in countryList) {
    let newoption = document.createElement("option");
    newoption.innerText = currcode;
    newoption.value = currcode;

    if (select.name === "from" && currcode === "USD") {
      newoption.selected = true;
    } else if (select.name === "to" && currcode === "INR") {
      newoption.selected = true;
    }

    select.append(newoption);
  }

  select.addEventListener("change", (evt) => {
    updateflag(evt.target);
  });
}

const updateflag = (select) => {
  let currcode = select.value;
  let countrycode = countryList[currcode];
  let newsrc = `https://flagsapi.com/${countrycode}/flat/64.png`;
  select.parentElement.querySelector("img").src = newsrc;
};

btn.addEventListener("click", async (e) => {
  e.preventDefault();

  console.log("clicked"); // 🔍 debug

  let amount = document.querySelector("#amount").value;

  if (amount === "" || amount <= 0) {
    amount = 1;
  }

  const url = `${base_url}/${fromcurrency.value}`;

  let response = await fetch(url);
  let data = await response.json();

  let rate = data.rates[tocurrency.value];

  let total = (amount * rate).toFixed(2);

  msg.innerText = `${amount} ${fromcurrency.value} = ${total} ${tocurrency.value}`;
});
