function timeUpdate() {
  function momentParisUpdate() {
    parisDate.innerHTML = moment().tz("Europe/Paris").format("MMMM Do YYYY");
    parisTime.innerHTML = moment()
      .tz("Europe/Paris")
      .format("h:mm:ss [<small>] A [</small>]");
  }
  function momentNewYorkUpdate() {
    newYorkDate.innerHTML = moment()
      .tz("America/New_York")
      .format("MMMM Do YYYY");
    newYorkTime.innerHTML = moment()
      .tz("America/New_York")
      .format("h:mm:ss [<small>] A [</small>]");
  }
  function momentTokyoUpdate() {
    tokyoDate.innerHTML = moment().tz("Asia/Tokyo").format("MMMM Do YYYY");
    tokyoTime.innerHTML = moment()
      .tz("Asia/Tokyo")
      .format("h:mm:ss [<small>] A [</small>]");
  }
  function momentHongKongkUpdate() {
    hongKongDate.innerHTML = moment()
      .tz("Asia/Hong_Kong")
      .format("MMMM Do YYYY");
    hongKongTime.innerHTML = moment()
      .tz("Asia/Hong_Kong")
      .format("h:mm:ss [<small>] A [</small>]");
  }
  let parisDate = document.querySelector("#paris-date");
  let parisTime = document.querySelector("#paris-time");
  let newYorkDate = document.querySelector("#new-york-date");
  let newYorkTime = document.querySelector("#new-york-time");
  let tokyoDate = document.querySelector("#tokyo-date");
  let tokyoTime = document.querySelector("#tokyo-time");
  let hongKongDate = document.querySelector("#hong-kong-date");
  let hongKongTime = document.querySelector("#hong-kong-time");
  momentParisUpdate();
  momentNewYorkUpdate();
  momentTokyoUpdate();
  momentHongKongkUpdate();
}
timeUpdate();
setInterval(timeUpdate, 1000);

function displayCityInfo(event) {
  let cityTimeZone = event.target.value;
  if (cityTimeZone === "local") {
    cityTimeZone = moment.tz.guess();
  }
  let cities = document.querySelector("#cities");
  let cityName = cityTimeZone.replace("_", " ").split("/")[1];
  let cityTime = moment()
    .tz(cityTimeZone)
    .format("h:mm:ss [<small>] A [</small>]");
  cities.innerHTML = `
    <div class="city">
      <div>
        <h2>${cityName}</h2>
        <div class="date">${moment().tz(cityTimeZone).format("MMMM Do YYYY")}</div>
      </div>
      <div class="time">${cityTime}</div>
    </div>
    <a href="/">Back to the main page</a>
`;
}

let dropdown = document.querySelector("#dropdown");
dropdown.addEventListener("change", displayCityInfo);
