fetch("./team.json")
  .then((response) => response.json())
  .then((data) => {
    if (!data || !data.team || data.team.length === 0) {
      const teamMembers = document.querySelector(".team-members");
      const li = document.createElement("li");
      li.textContent = "No team members found...";
      teamMembers.append(li);
      return;
    }

    data.team.forEach((element) => {
      console.log(element);

      const teamMembers = document.querySelector(".team-members");
      const description = element.description.slice(0, 23) + "...";

      const li = document.createElement("li");
      li.classList = "flex gap-4 bg-[#00000078] p-3 rounded-lg overflow-hidden";

      const figure = document.createElement("figure");
      figure.classList = "h-fit bg-secondary-100 rounded-lg overflow-hidden";
      figure.innerHTML = `<img src="${element.image}" alt="${element.name}" width="50" height="50" />`;

      const div = document.createElement("div");
      div.classList = "";
      div.innerHTML = `
                <h3 class="mt-1"><strong>${element.name}</strong></h3>
                <p class="mt-1 text-gray-300">${description}</p>
            `;

      const position = document.createElement("div");
      position.classList =
        "mt-1 border border-white font-bold text-base text-center py-1 rounded-lg bg-secondary-100";
      position.textContent = element.role;
      div.appendChild(position);

      li.appendChild(figure);
      li.appendChild(div);

      teamMembers.appendChild(li);
    });
  })
  .catch((error) => {
    console.error(error);
  });

const input = document.querySelector(".input");
const searchBtn = document.querySelector(".search-btn");
const clearSearchBtn = document.querySelector(".clear-search-btn");

const timeZoneMap = {
  // City timezones
  "whitsunday island": "Australia/Brisbane",
  zakynthos: "Europe/Athens",
  "siem reap": "Asia/Phnom_Penh",
  madurai: "Asia/Kolkata",

  // Country timezones (fallback to capital or common timezone)
  japan: "Asia/Tokyo",
  italy: "Europe/Rome",
  australia: "Australia/Sydney",
  greece: "Europe/Athens",
  cambodia: "Asia/Phnom_Penh",
  india: "Asia/Kolkata",
};

searchBtn.addEventListener("click", () => {
  const searchInputVal = input.value.trim().toLowerCase();
  const searchResult = document.querySelector(".search-result");
  searchResult.innerHTML = "";

  if (!searchInputVal) {
    const li = document.createElement("li");
    li.textContent = "Please enter a search term.";
    searchResult.appendChild(li);
    return;
  }

  fetch("../travel.json")
    .then((response) => response.json())
    .then((data) => {
      if (!data || typeof data !== "object") {
        const li = document.createElement("li");
        li.textContent = "Data not found...";
        searchResult.appendChild(li);
        return;
      }

      let flag = false;

      Object.keys(data).forEach((categoryKey) => {
        const categoryArray = data[categoryKey];

        if (Array.isArray(categoryArray)) {
          categoryArray.forEach((element) => {
            const name = element.name.toLowerCase();
            const city = element.city.toLowerCase();
            const country = element.country.toLowerCase();

            if (
              searchInputVal === name ||
              searchInputVal === city ||
              searchInputVal === country
            ) {
              flag = true;

              const timeZone =
                timeZoneMap[city] || timeZoneMap[country] || "UTC";

              const now = new Date();
              const options = {
                timeZone,
                hour12: true,
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                year: "numeric",
                month: "short",
                day: "numeric",
              };
              const formatter = new Intl.DateTimeFormat("en-US", options);
              const formattedDateTime = formatter.format(now);

              const li = document.createElement("li");
              li.className = "w-[420px]";

              const dateTimeDiv = document.createElement("div");
              dateTimeDiv.className =
                "bg-primary-100 text-white p-2 rounded-md font-semibold text-sm shadow";
              dateTimeDiv.textContent = `Current Local Time (${timeZone}): ${formattedDateTime}`;
              li.appendChild(dateTimeDiv);

              // Result container
              const resultContainer = document.createElement("div");
              resultContainer.className =
                "bg-white overflow-hidden rounded-md mt-5 shadow";
              const figure = document.createElement("figure");
              figure.className = "w-[420px] h-60";
              figure.innerHTML = `<img src="${element.image}" alt="${element.name}" class="w-full h-full object-cover" />`;

              const div = document.createElement("div");
              div.className = "p-2.5";
              div.innerHTML = `
                <h2 class="mt-1 font-bold">${element.name}</h2>
                <article class="mt-2.5">
                  <p class="text-base leading-5">${element.description}</p>
                </article>
                <a href="#" class="block mt-2.5 w-fit text-base font-medium py-1 px-3.5 bg-primary-100 text-white overflow-hidden rounded-lg">
                  visit
                </a>
              `;

              resultContainer.appendChild(figure);
              resultContainer.appendChild(div);
              li.appendChild(resultContainer);

              searchResult.appendChild(li);
            }
          });
        }
      });

      if (!flag) {
        const li = document.createElement("li");
        li.className =
          "bg-white px-2 py-1 overflow-hidden rounded-md shadow-2xl";
        const p = document.createElement("p");
        p.innerHTML = `Result not found for "${input.value}".`;
        p.className = "text-base leading-5";
        li.appendChild(p);
        searchResult.appendChild(li);
      }
    })
    .catch((error) => {
      console.error("Error fetching JSON data:", error);
      const li = document.createElement("li");
      li.textContent = "Error fetching data.";
      document.querySelector(".search-result").appendChild(li);
    });
});

clearSearchBtn.addEventListener("click", () => {
  input.value = "";
  document.querySelector(".search-result").innerHTML = "";
});
