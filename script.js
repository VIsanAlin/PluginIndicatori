const carousels = document.querySelectorAll(".container-stack");
// Curs Valutar
// Funcția pentru a calcula perechi de zile lucrătoare consecutive
// Funcția pentru a calcula ultima zi lucrătoare
function getLastWeekday(date) {
  const day = new Date(date);
  do {
    day.setDate(day.getDate() - 1); // Scădem o zi
  } while (day.getDay() === 0 || day.getDay() === 6); // Evităm weekendurile
  return day;
}

// Funcția principală
async function fetchAndCompareCurrencyData(containers) {
  try {
    const today = new Date();

    // Verificăm dacă este trecut de ora 18:00
    const isAfter6PM = today.getHours() >= 18;

    // Determinăm ziua curentă în funcție de ora actuală
    const currentDay = isAfter6PM
      ? today // Dacă este trecut de ora 18:00, folosim ziua curentă
      : getLastWeekday(today); // Dacă este înainte de ora 18:00, revenim la ultima zi lucrătoare

    // Determinăm ultima zi lucrătoare anterioară
    const previousDay = getLastWeekday(currentDay);

    // Convertim datele în format ISO
    const currentDateString = currentDay.toISOString().split("T")[0];
    const previousDateString = previousDay.toISOString().split("T")[0];

    console.log("currentDateString:", currentDateString);
    console.log("previousDateString:", previousDateString);

    let html = "<h2>Comparare Cursuri Valutare</h2>";

    // Definim perechile de valute pe care le dorim
    const currencyLinks = [
      {
        label: "USD/EUR",
        url: (startDate, endDate) =>
          `https://data-api.ecb.europa.eu/service/data/EXR/D.USD.EUR.SP00.A?startPeriod=${startDate}&endPeriod=${endDate}&format=jsondata`,
      },
      {
        label: "RON/EUR",
        url: (startDate, endDate) =>
          `https://data-api.ecb.europa.eu/service/data/EXR/D.RON.EUR.SP00.A?startPeriod=${startDate}&endPeriod=${endDate}&format=jsondata`,
      },
    ];

    // Iterăm prin fiecare link de valute și facem request
    for (const currency of currencyLinks) {
      const url = currency.url(previousDateString, currentDateString);
      const response = await fetch(url);
      const data = await response.json();
      console.log(data);
      console.log(data.dataSets);
      if (data && data.dataSets) {
        const observations = data.dataSets[0].series["0:0:0:0:0"].observations;
        const observationKeys = Object.keys(observations);
        console.log(observations);
        console.log(observationKeys);
        if (observationKeys.length >= 2) {
          const valueDay1 = observations[observationKeys[0]][0]; // Valoarea pentru ziua precedentă
          const valueDay2 = observations[observationKeys[1]][0]; // Valoarea pentru ziua curentă
          const difference = (valueDay2 - valueDay1).toFixed(4); // Calculăm diferența
          console.log(valueDay1);
          containers.forEach((container) => {
            const gdpCard = document.createElement("div");
            gdpCard.className = "gdp-card";

            const img = document.createElement("img");
            img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
            img.alt = "Indicator";

            const infoDiv = document.createElement("div");
            infoDiv.className = "gdp-info";

            const title = document.createElement("span");
            title.className = "gdp-title";
            title.textContent = `${currency.label}`;

            const valueDifferenceContainer = document.createElement("div");
            valueDifferenceContainer.className = "value-difference-container";

            const valueSpan = document.createElement("span");
            valueSpan.className = "gdp-value";
            valueSpan.textContent = `${valueDay2}`;

            const differenceSpan = document.createElement("span");
            differenceSpan.className = "gdp-difference";
            differenceSpan.textContent =
              difference > 0 ? `+${difference}` : `${difference}`;
            differenceSpan.classList.add(
              difference >= 0 ? "positive" : "negative"
            );

            valueDifferenceContainer.appendChild(valueSpan);
            valueDifferenceContainer.appendChild(differenceSpan);

            infoDiv.appendChild(title);
            infoDiv.appendChild(valueDifferenceContainer);

            gdpCard.appendChild(img);
            gdpCard.appendChild(infoDiv);

            container.appendChild(gdpCard);
          });
        }
      }
    }
  } catch (error) {
    console.error("Eroare:", error);
  }
}

//Real GDP per capita
async function fetchGDPData(containers) {
  const gdpUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tipsna40?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";

  try {
    const response = await fetch(gdpUrl);
    const data = await response.json();

    const values = Object.values(data.value);
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];
    const difference = lastValue - secondLastValue;

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "PIB";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare:", error);
  }
}

//Inflatia
async function fetchInfData(containers) {
  const inflationUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/tec00118?format=JSON&sinceTimePeriod=2020&geo=RO&lang=en";
  try {
    const response = await fetch(inflationUrl);
    const data = await response.json();

    const values = Object.values(data.value);
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];
    const difference = (lastValue - secondLastValue).toFixed(2);

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Inflatie";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare:", error);
  }
}

// Ratele dobanzilor
async function fetchInterestRate(containers) {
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

      containers.forEach((container) => {
        const gdpCard = document.createElement("div");
        gdpCard.className = "gdp-card";

        const img = document.createElement("img");
        img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
        img.alt = "Indicator";

        const infoDiv = document.createElement("div");
        infoDiv.className = "gdp-info";

        const title = document.createElement("span");
        title.className = "gdp-title";
        title.textContent = "Ratele dobanzilor";

        const valueDifferenceContainer = document.createElement("div");
        valueDifferenceContainer.className = "value-difference-container";

        const valueSpan = document.createElement("span");
        valueSpan.className = "gdp-value";
        valueSpan.textContent = `${lastValue}`;

        const differenceSpan = document.createElement("span");
        differenceSpan.className = "gdp-difference";
        differenceSpan.textContent =
          difference > 0 ? `+${difference}` : `${difference}`;
        differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

        valueDifferenceContainer.appendChild(valueSpan);
        valueDifferenceContainer.appendChild(differenceSpan);

        infoDiv.appendChild(title);
        infoDiv.appendChild(valueDifferenceContainer);

        gdpCard.appendChild(img);
        gdpCard.appendChild(infoDiv);

        container.appendChild(gdpCard);
      });
    }
  } catch (error) {
    console.error("Eroare la obținerea datelor:", error); // Afișăm eroarea în caz de eșec
  }
}

// Somajul
async function fetchUnemployData(containers) {
  const unemployUrl =
    "https://ec.europa.eu/eurostat/api/dissemination/statistics/1.0/data/une_rt_m?format=JSON&sinceTimePeriod=2024-01&geo=RO&unit=PC_ACT&s_adj=SA&age=TOTAL&sex=T&lang=en";
  try {
    const response = await fetch(unemployUrl);
    const data = await response.json();

    const values = Object.values(data.value);
    const lastValue = values[values.length - 1];
    const secondLastValue = values[values.length - 2];
    const difference = (lastValue - secondLastValue).toFixed(2);
    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Somajul";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare:", error);
  }
}

// Rata de economisire
async function fetchEconomisire(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Rata de economisire";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Balanta comerciala
async function fetchBalance(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Balanta comerciala";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Datoria publică raportată la PIB
async function fetchDatoriePIB(containers) {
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
    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Datorie PIB";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Puterea de cumpărare -> Raportat la Populatie
async function fetchPPC(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Puterea de cumpărare";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Rata de ocupare a forței de muncă
async function fetchOccupation(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Ocupare forta de munca";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Costul unitar al muncii
async function fetchCostMunca(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Cost unitar al muncii";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicele prețurilor de consum (IPC)
async function fetchPreturiCosum(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "IPC";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicele prețurilor producătorilor
async function fetchPreturiProd(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Indice preturi producatori";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Indicatorul sentimentului economic
async function fetchSentimentEconomic(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Sentiment economic";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Productivitatea Muncii
async function productivityLabour(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Productivitatea muncii";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Cheltuielile Guvernamentale
async function governmentExpends(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Cheltuieli guvernamentale";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//  Business investment to GDP ratio
async function corporateInvestmentRate(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Investitii firme";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Gini Index
async function giniIndex(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "GINI Index";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Patente inregistrate
async function inovarePatente(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Patente inregistrate";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Rata de Utilizare a Capacităților de Producție
async function rataUtilizareProductie(containers) {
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

    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "Rata de utilizare a productiei";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

//Export + import energie electrica RO
async function exportImportEnergy(containers) {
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
    containers.forEach((container) => {
      createEnergyCard(exportData, "Export energie electrica", container);
      createEnergyCard(importData, "Import energie electrica", container);
    });
  } catch (error) {
    console.error("Eroare CORS:", error); // Afișăm eroarea în caz de eșec
  }
}

// Funcție generală pentru a crea un card cu datele energiei
function createEnergyCard(data, titleText, container) {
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

  // Crearea cardului
  const card = document.createElement("div");
  card.className = "gdp-card";

  // Imaginea
  const img = document.createElement("img");
  img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
  img.alt = "Indicator";

  // Informațiile
  const infoDiv = document.createElement("div");
  infoDiv.className = "gdp-info";

  const title = document.createElement("span");
  title.className = "gdp-title";
  title.textContent = titleText;

  const valueDifferenceContainer = document.createElement("div");
  valueDifferenceContainer.className = "value-difference-container";

  const valueSpan = document.createElement("span");
  valueSpan.className = "gdp-value";
  valueSpan.textContent = `${lastValue}`;

  const differenceSpan = document.createElement("span");
  differenceSpan.className = "gdp-difference";
  differenceSpan.textContent =
    difference > 0 ? `+${difference}` : `${difference}`;
  differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

  // Adăugarea elementelor
  valueDifferenceContainer.appendChild(valueSpan);
  valueDifferenceContainer.appendChild(differenceSpan);

  infoDiv.appendChild(title);
  infoDiv.appendChild(valueDifferenceContainer);

  card.appendChild(img);
  card.appendChild(infoDiv);

  // Adăugăm cardul în container
  container.appendChild(card);
}

async function fetchDailyIRCC(containers) {
  const proxyUrl = "https://cors-anywhere.herokuapp.com/";
  const targetUrl = "https://www.cursbnr.ro/ircc";

  try {
    const response = await fetch(proxyUrl + targetUrl);
    const body = await response.text();

    // Parsăm HTML-ul pentru a căuta tabelul
    const parser = new DOMParser();
    const doc = parser.parseFromString(body, "text/html");

    // Căutăm tabelul cu IRCC zilnic
    const dailyRows = doc.querySelectorAll("table.table-md tbody tr");

    let irccValues = [];
    let incrementCount = 0; // Variabila pentru a ține evidența incrementărilor

    dailyRows.forEach((row) => {
      if (incrementCount >= 3) {
        return; // Oprește funcția dacă s-au făcut deja 3 incrementări
      }

      const cells = row.querySelectorAll("td");
      if (cells.length >= 2) {
        const irccValue = parseFloat(cells[1].textContent.trim());
        irccValues.push(irccValue);
        incrementCount++; // Incrementăm numărul de adăugări
        console.log(`IRCC Zilnic : ${irccValues}`);
      }
    });

    if (irccValues.length < 2) {
      console.error("Nu există suficiente date pentru calcul.");
      return;
    }

    const lastValue = irccValues[0];
    const secondLastValue = irccValues[1];
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Generarea conținutului pentru containere
    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "IRCC Zilnic";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare la preluarea datelor IRCC:", error);
  }
}

async function fetchIrcc(containers) {
  const proxyUrl = "https://cors-anywhere.herokuapp.com/";
  const targetUrl = "https://www.cursbnr.ro/ircc";

  try {
    const response = await fetch(proxyUrl + targetUrl);
    const body = await response.text();

    // Parsăm HTML-ul pentru a căuta tabelul
    const parser = new DOMParser();
    const doc = parser.parseFromString(body, "text/html");

    // Căutăm toate rândurile din tabelul cu clasele corespunzătoare
    const rows = doc.querySelectorAll("table.table tbody tr");

    // Extragerea ultimelor două valori
    let irccValues = [];

    for (const row of rows) {
      const cells = row.querySelectorAll("td");
      if (cells.length > 1 && cells[1].classList.contains("ingrosat")) {
        const irccValue = parseFloat(
          cells[1].textContent.trim().replace(",", ".")
        );
        if (!isNaN(irccValue)) {
          irccValues.push(irccValue);
          console.log(`IRCC Trimestrial : ${irccValues}`);
        }
        if (irccValues.length >= 3) {
          break;
        }
      }
    }

    const lastValue = irccValues[0];
    const secondLastValue = irccValues[1];
    const difference = (lastValue - secondLastValue).toFixed(2);

    // Generarea conținutului pentru containere
    containers.forEach((container) => {
      const gdpCard = document.createElement("div");
      gdpCard.className = "gdp-card";

      const img = document.createElement("img");
      img.src = difference >= 0 ? "Frame 569 (1).svg" : "Frame 569.svg";
      img.alt = "Indicator";

      const infoDiv = document.createElement("div");
      infoDiv.className = "gdp-info";

      const title = document.createElement("span");
      title.className = "gdp-title";
      title.textContent = "IRCC Trimestrial";

      const valueDifferenceContainer = document.createElement("div");
      valueDifferenceContainer.className = "value-difference-container";

      const valueSpan = document.createElement("span");
      valueSpan.className = "gdp-value";
      valueSpan.textContent = `${lastValue}`;

      const differenceSpan = document.createElement("span");
      differenceSpan.className = "gdp-difference";
      differenceSpan.textContent =
        difference > 0 ? `+${difference}` : `${difference}`;
      differenceSpan.classList.add(difference >= 0 ? "positive" : "negative");

      valueDifferenceContainer.appendChild(valueSpan);
      valueDifferenceContainer.appendChild(differenceSpan);

      infoDiv.appendChild(title);
      infoDiv.appendChild(valueDifferenceContainer);

      gdpCard.appendChild(img);
      gdpCard.appendChild(infoDiv);

      container.appendChild(gdpCard);
    });
  } catch (error) {
    console.error("Eroare la preluarea datelor IRCC:", error);
  }
}

async function populateAllContainers() {
  await Promise.all([
    fetchGDPData(carousels), // Populăm toate containerele cu datele PIB
    fetchInfData(carousels), // Populăm cu datele despre inflație
    fetchInterestRate(carousels), // Populăm cu ratele dobânzilor
    fetchUnemployData(carousels), // Populăm cu datele despre șomaj
    fetchEconomisire(carousels), // Rata de economisire
    fetchBalance(carousels), // Balanta comerciala
    fetchDatoriePIB(carousels), // Datorie PIB
    fetchPPC(carousels), // Puterea de cumparare
    fetchOccupation(carousels), //Ocupare forta de munca
    fetchCostMunca(carousels), // Cost munca
    fetchPreturiCosum(carousels), // IPC
    fetchPreturiProd(carousels), // Preturi producator
    fetchSentimentEconomic(carousels), // Sentiment economic
    productivityLabour(carousels), //Productivitatea muncii
    governmentExpends(carousels), // Cheltuieli guvernamentale
    corporateInvestmentRate(carousels), // Investitii firme
    giniIndex(carousels), // GINI Index
    inovarePatente(carousels), //Numar patente inregistrate
    rataUtilizareProductie(carousels), // Rata de utilizare a capacitatilor de productie
    exportImportEnergy(carousels), // Exportul si importul de energie electrica
    fetchAndCompareCurrencyData(carousels), // USD/EUR + RON/EUR
    fetchIrcc(carousels), //IRCC Trimestrial
    fetchDailyIRCC(carousels), //IRCC Zilnic
  ]);
}

populateAllContainers();

//BCI Index
async function BCIIndex() {
  const BCIIndexUrl =
    "https://sdmx.oecd.org/public/rest/data/OECD.SDD.STES,DSD_STES@DF_CLI,/ROU.M.BCICP...AA...H?startPeriod=2023-01";

  try {
    const response = await fetch(BCIIndexUrl);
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
