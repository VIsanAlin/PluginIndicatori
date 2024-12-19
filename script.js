const carousel = document.querySelector(".carousel");
carousel.innerHTML += carousel.innerHTML;
//Real GDP per capita
async function fetchGDPData() {
  const gdpUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tipsna40?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";

  try {
    const response = await fetch(gdpUrl);
    const data = await response.json();

    // Extragem valorile
    const values = Object.values(data.value);
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];
    const difference = lastValue - secondLastValue;

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "PIB";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare:", error);
  }
}

//Inflatia
async function fetchInfData() {
  const inflationUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tec00118?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(inflationUrl);

    const data = await response.json();

    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Inflatie";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Ratele dobanzilor
async function fetchInterestRate() {
  const endDate = new Date();
  const startDate = new Date();
  startDate.setMonth(startDate.getMonth() - 6);

  const formattedEndDate = endDate.toISOString().split("T")[0]; // Format YYYY-MM-DD
  const formattedStartDate = startDate.toISOString().split("T")[0]; // Format YYYY-MM-DD

  const url = `https://data-api.ecb.europa.eu/service/data/FM/B.U2.EUR.4F.KR.MLFR.LEV?startPeriod=${formattedStartDate}&endPeriod=${formattedEndDate}&format=jsondata`;

  try {
    const response = await fetch(url);
    const data = await response.json(); // Parsăm răspunsul în format JSON

    if (data && data.dataSets) {
      const observations =
        data.dataSets[0].series["0:0:0:0:0:0:0"].observations;
      const values = Object.values(observations); // Valorile sunt stocate pe cheile "0", "1", "2", etc.

      const lastValue = values[values.length - 1][0]; // Ultima valoare (de exemplu, 3.4)
      const secondLastValue = values[values.length - 2][0]; // Penultima valoare (de exemplu, 3.65)

      // Calculăm diferența
      const difference = lastValue - secondLastValue;

      // Crearea containerului principal
      const container = document.createElement("div");
      container.className = "gdp-card";

      // Imaginea din stânga
      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
      img.alt = "Indicator";

      // Secțiunea cu informațiile GDP
      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      // Titlul
      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Rate dobanzi";

      // Container pentru valoare și diferență
      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      // Valoarea PIB
      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      // Diferența PIB
      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      // Adăugăm elementele în containere
      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      container.appendChild(img);
      container.appendChild(infoDiv);

      carousel.appendChild(container); // Adăugăm cardul în body
    }
  } catch (error) {
    console.error("Eroare la obținerea datelor:", error); // Afișăm eroarea în caz de eșec
  }
}

// Somajul
async function fetchUnemployData() {
  const unemployUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/une_rt_m?format=JSON&sinceTimePeriod=2024-01&geo=RO&unit=PC_ACT&s_adj=SA&age=TOTAL&sex=T&lang=en";
  try {
    const response = await fetch(unemployUrl);
    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Construirea mesajului
    let message = `Somajul: ${lastValue} `;
    if (difference > 0) {
      message += `+${difference}`; // Dacă diferența este pozitivă
    } else if (difference < 0) {
      message += `${difference}`; // Dacă diferența este negativă (minus inclus automat)
    } else {
      message += `±0`; // Dacă nu există diferență
    }

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Somajul";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.log("Eroare:", error);
  }
}

// Curs Valutar
// Funcția pentru a calcula perechi de zile lucrătoare consecutive
function getWeekdayPairs() {
  const today = new Date();
  const pairs = [];

  for (let i = 0; i < 6; i++) {
    // Iterăm pentru ultimele 6 zile
    const day1 = new Date(today);
    day1.setDate(today.getDate() - i - 1); // Ziua 1 (anterior)

    const day2 = new Date(today);
    day2.setDate(today.getDate() - i); // Ziua 2 (curentă)

    // Adăugăm doar perechile zilelor lucrătoare
    if (
      day1.getDay() >= 1 &&
      day1.getDay() <= 5 &&
      day2.getDay() >= 1 &&
      day2.getDay() <= 5
    ) {
      pairs.push({
        startDate: day1.toISOString().split("T")[0],
        endDate: day2.toISOString().split("T")[0],
      });
    }
  }
  return pairs;
}

// Curs Valutar
async function fetchAndCompareCurrencyData() {
  try {
    const pairs = getWeekdayPairs(); // Obținem perechi valide
    let html = "<h2>Comparare Cursuri Valutare</h2>";

    // Definim perechile de valute pe care le dorim
    const currencyLinks = [
      {
        label: "EUR/USD",
        url: (startDate, endDate) =>
          `https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?startPeriod=${startDate}&endPeriod=${endDate}&format=jsondata`,
      },
      {
        label: "RON/EUR",
        url: (startDate, endDate) =>
          `https://data-api.ecb.europa.eu/service/data/EXR/D.RON.EUR.SP00.A?startPeriod=${startDate}&endPeriod=${endDate}&format=jsondata`,
      },
    ];

    // Iterăm prin fiecare pereche de valute
    for (const pair of pairs) {
      html += `<h3>Perioada: ${pair.startDate} → ${pair.endDate}</h3>`;

      // Iterăm prin fiecare link de valute și facem request
      for (const currency of currencyLinks) {
        const url = currency.url(pair.startDate, pair.endDate);
        const response = await fetch(url);
        const data = await response.json();

        if (data && data.dataSets) {
          const observations =
            data.dataSets[0].series["0:0:0:0:0"].observations;
          const observationKeys = Object.keys(observations);

          if (observationKeys.length === 2) {
            const valueDay1 = observations[observationKeys[0]][0]; // Valoarea pentru ziua 1
            const valueDay2 = observations[observationKeys[1]][0]; // Valoarea pentru ziua 2

            const difference = (valueDay2 - valueDay1).toFixed(4); // Calculăm diferența
            const trend = valueDay2 > valueDay1 ? "Crescut" : "Scăzut";

            // Construim HTML-ul pentru fiecare pereche de valute
            // Crearea containerului principal
            // Crearea containerului principal
            const container = document.createElement("div");
            container.className = "gdp-card";

            // Imaginea din stânga
            const img = document.createElement("img");
            img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
            img.alt = "Indicator";

            // Secțiunea cu informațiile GDP
            const infoDiv = document.createElement("div");
            infoDiv.className = "gdp-info";

            // Titlul
            const title = document.createElement("span");
            title.className = "gdp-title";
            title.textContent = `${currency.label}`;

            // Container pentru valoare și diferență
            const valueDifferenceContainer = document.createElement("div");
            valueDifferenceContainer.className = "value-difference-container";

            // Valoarea PIB
            const valueSpan = document.createElement("span");
            valueSpan.className = "gdp-value";
            valueSpan.textContent = `${valueDay2}`;

            // Diferența PIB
            const differenceSpan = document.createElement("span");
            differenceSpan.className = "gdp-difference";
            differenceSpan.textContent =
              difference > 0 ? `+${difference}` : `${difference}`;
            differenceSpan.classList.add(
              difference >= 0 ? "positive" : "negative"
            );

            // Adăugăm elementele în containere
            valueDifferenceContainer.appendChild(valueSpan);
            valueDifferenceContainer.appendChild(differenceSpan);

            infoDiv.appendChild(title);
            infoDiv.appendChild(valueDifferenceContainer);

            container.appendChild(img);
            container.appendChild(infoDiv);

            carousel.appendChild(container); // Adăugăm cardul în body
          } else {
            html += `<p>Date incomplete pentru perioada ${pair.startDate} → ${pair.endDate} la ${currency.label}</p>`;
          }
        } else {
          html += `<p>Eroare la preluarea datelor pentru perioada ${pair.startDate} → ${pair.endDate} la ${currency.label}</p>`;
        }
      }
    }
  } catch (error) {
    console.error("Eroare:", error);
    document.getElementById("currency-data").innerHTML =
      "<p>Eroare la conectarea la API.</p>";
  }
}

// Rata de economisire
async function fetchEconomisire() {
  const economiiUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tec00131?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(economiiUrl);

    const data = await response.json();

    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Rata de economisire";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Balanta comerciala
async function fetchBalance() {
  const balantaUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/teiet215?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(balantaUrl);

    const data = await response.json();

    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Balanta comerciala";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Datoria publică raportată la PIB
async function fetchDatoriePIB() {
  const datorieUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10q_ggdebt?format=JSON&sinceTimePeriod=2020&geo=RO&unit=PC_GDP&na_item=GD&sector=S13&lang=en";
  try {
    const response = await fetch(datorieUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);
    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Datoria publică raportată la PIB";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Puterea de cumpărare -> Raportat la Populatie
async function fetchPPC() {
  const PPCUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_ppp_ind?format=JSON&sinceTimePeriod=2020&geo=RO&na_item=PPP_EU27_2020&ppp_cat=A01&lang=en";
  try {
    const response = await fetch(PPCUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Putere de cumparare";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Rata de ocupare a forței de muncă
async function fetchOccupation() {
  const occupationUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/lfsi_emp_a?format=JSON&sinceTimePeriod=2020&geo=RO&unit=PC_POP&indic_em=EMP_LFS&sex=T&age=Y20-64&lang=en";
  try {
    const response = await fetch(occupationUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Rata ocupare forta de munca";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Costul unitar al muncii
async function fetchCostMunca() {
  const costMuncaUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nama_10_lp_ulc?format=JSON&sinceTimePeriod=2020&geo=RO&unit=I15&na_item=NULC_HW&lang=en";
  try {
    const response = await fetch(costMuncaUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Cost unitar al muncii";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicele prețurilor de consum (IPC)
async function fetchPreturiCosum() {
  const preturiConsumUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/prc_hicp_aind?format=JSON&sinceTimePeriod=2020&geo=RO&unit=INX_A_AVG&coicop=CP00&lang=en";
  try {
    const response = await fetch(preturiConsumUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Cost unitar al muncii";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicele prețurilor producătorilor
async function fetchPreturiProd() {
  const preturiProdUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sts_inppd_m?format=JSON&sinceTimePeriod=2020&geo=RO&unit=I21&indic_bt=PRC_PRR_DOM&nace_r2=B-E36&lang=en";
  try {
    const response = await fetch(preturiProdUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Cost unitar al muncii";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicatorul sentimentului economic
async function fetchSentimentEconomic() {
  const sentEcoUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/teibs010?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(sentEcoUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Cost unitar al muncii";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Productivitatea Muncii
async function productivityLabour() {
  const productivityLabourURL =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tesem160?format=JSON&sinceTimePeriod=2020&geo=RO&unit=PC_EU27_2020_MPPS_CP&na_item=NLPR_PER&lang=en";
  try {
    const response = await fetch(productivityLabourURL);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Productivitatea muncii";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Export + import energie electrica RO
async function exportImportEnergy() {
  const exportEnergieUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_te_eh?format=JSON&sinceTimePeriod=2020&geo=RO&unit=GWH&siec=E7000&partner=TOTAL&lang=en";
  const importEnergieUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nrg_ti_eh?format=JSON&sinceTimePeriod=2020&geo=RO&unit=GWH&siec=E7000&partner=TOTAL&lang=en";

  try {
    // Fetch pentru ambele URL-uri în paralel
    const [exportResponse, importResponse] = await Promise.all([
      fetch(exportEnergieUrl),
      fetch(importEnergieUrl),
    ]);

    // Obținem datele JSON din răspunsuri
    const exportData = await exportResponse.json();
    const importData = await importResponse.json();

    // Procesăm datele de export
    createEnergyCard(exportData, "Export energie electrica");

    // Procesăm datele de import
    createEnergyCard(importData, "Import energie electrica");
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Funcție generală pentru a crea un card cu datele energiei
function createEnergyCard(data, titleText) {
  const values = Object.values(data.value);
  if (values.length < 2) {
    console.error("Date insuficiente pentru calcul.");
    return;
  }

  // Extragerea ultimelor două valori
  const lastValue = values[values.length - 1];
  const secondLastValue = values[values.length - 2];

  // Calcularea diferenței
  const difference = (lastValue - secondLastValue).toFixed(2);

  // Crearea containerului principal
  const container = document.createElement("div");
  container.className = "gdp-card";

  // Imaginea din stânga
  const img = document.createElement("img");
  img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
  img.alt = "Indicator";

  // Secțiunea cu informațiile GDP
  const infoDiv = document.createElement("div");
  infoDiv.className = "gdp-info";

  // Titlul
  const title = document.createElement("span");
  title.className = "gdp-title";
  title.textContent = titleText;

  // Container pentru valoare și diferență
  const valueDifferenceContainer = document.createElement("div");
  valueDifferenceContainer.className = "value-difference-container";

  // Valoarea
  const valueSpan = document.createElement("span");
  valueSpan.className = "gdp-value";
  valueSpan.textContent = `${lastValue}`;

  // Diferența
  const differenceSpan = document.createElement("span");
  differenceSpan.className = "gdp-difference";
  differenceSpan.textContent =
    difference > 0 ? `+${difference}` : `${difference}`;
  differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

  // Adăugăm elementele în containere
  valueDifferenceContainer.appendChild(valueSpan);
  valueDifferenceContainer.appendChild(differenceSpan);

  infoDiv.appendChild(title);
  infoDiv.appendChild(valueDifferenceContainer);

  container.appendChild(img);
  container.appendChild(infoDiv);

  // Adăugăm cardul în carousel sau alt container
  const carousel = document.querySelector(".carousel"); // Asigură-te că există un container cu această clasă
  carousel.appendChild(container);
}

// Cheltuielile Guvernamentale
async function governmentExpends() {
  const govExpUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/gov_10a_main?format=JSON&sinceTimePeriod=2020&geo=RO&unit=MIO_NAC&sector=S13&na_item=TE&lang=en";
  try {
    const response = await fetch(govExpUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Cheltuielile Guvernamentale";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//  Business investment to GDP ratio
async function corporateInvestmentRate() {
  const corporateInvestmentUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/nasa_10_ki?format=JSON&sinceTimePeriod=2020&geo=RO&unit=PC&na_item=P51G_RAT_GDP_BUS&lang=en";
  try {
    const response = await fetch(corporateInvestmentUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Investitii Firme";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Gini Index
async function giniIndex() {
  const giniIndexUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tessi190?format=JSON&sinceTimePeriod=2020&geo=RO&age=TOTAL&statinfo=GINI_HND&lang=en";

  try {
    const response = await fetch(giniIndexUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "GINI ";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Patente inregistrate
async function inovarePatente() {
  const patenteUrl =
    "    https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/sdg_09_40?format=JSON&sinceTimePeriod=2020&geo=RO&unit=NR&coop_ptn=APPL&lang=en";
  try {
    const response = await fetch(patenteUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Patente inregistrate ";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Rata de Utilizare a Capacităților de Producție
async function rataUtilizareProductie() {
  const utilizareProductieUrl =
    "    https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/teibs070?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(utilizareProductieUrl);

    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Utilizare Productie ";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//BCI Index
async function BCIIndex() {
  const BCIIndexUrl =
    "https://sdmx.oecd.org/public/rest/data/OECD.SDD.STES,DSD_STES@DF_CLI,/ROU.M.BCICP...AA...H?startPeriod=2023-01";

  try {
    const response = await fetch(BCIIndexUrl);
    console.log(response);
    const data = await response.json();
    const values = Object.values(data.value); // Array: [9820, 10450, 10910, 11170]

    // Extragerea ultimelor două valori
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];

    // Calcularea diferenței
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Crearea containerului principal
    const container = document.createElement("div");
    container.className = "gdp-card";

    // Imaginea din stânga
    const img = document.createElement("img");
    img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg"; // Imaginea corectă
    img.alt = "Indicator";

    // Secțiunea cu informațiile GDP
    const infoDiv = document.createElement("div");
    infoDiv.className = "gdp-info";

    // Titlul
    const title = document.createElement("span");
    title.className = "gdp-title";
    title.textContent = "Utilizare Productie ";

    // Container pentru valoare și diferență
    const valueDifferenceContainer = document.createElement("div");
    valueDifferenceContainer.className = "value-difference-container";

    // Valoarea PIB
    const valueSpan = document.createElement("span");
    valueSpan.className = "gdp-value";
    valueSpan.textContent = `${lastValue}`;

    // Diferența PIB
    const differenceSpan = document.createElement("span");
    differenceSpan.className = "gdp-difference";
    differenceSpan.textContent =
      difference > 0 ? `+${difference}` : `${difference}`;
    differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

    // Adăugăm elementele în containere
    valueDifferenceContainer.appendChild(valueSpan);
    valueDifferenceContainer.appendChild(differenceSpan);

    infoDiv.appendChild(title);
    infoDiv.appendChild(valueDifferenceContainer);

    container.appendChild(img);
    container.appendChild(infoDiv);

    carousel.appendChild(container); // Adăugăm cardul în body
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//
fetchEconomisire();
fetchBalance();
fetchDatoriePIB();
fetchPPC();
fetchOccupation();
fetchCostMunca();
fetchPreturiCosum();
fetchPreturiProd();
fetchSentimentEconomic();

//
fetchGDPData();
fetchInfData();
fetchInterestRate();
fetchUnemployData();
fetchAndCompareCurrencyData();

//
productivityLabour();
exportImportEnergy();
governmentExpends();
corporateInvestmentRate();
giniIndex();
inovarePatente();
rataUtilizareProductie();
BCIIndex();
