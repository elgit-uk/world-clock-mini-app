function timeUpdate() {
  function momentLocalInfoUpdate() {
    localCity.innerHTML = localTimezone.replace("_", " ").split("/").pop();
    localDate.innerHTML = moment().tz(localTimezone).format("MMMM Do YYYY");
    localTime.innerHTML = moment().format("h:mm:ss [<small>] A [</small>]");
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
  let localDate = document.querySelector("#local-date");
  let localTime = document.querySelector("#local-time");
  let localTimezone = moment.tz.guess();
  let localCity = document.querySelector("#local-city");
  let newYorkDate = document.querySelector("#new-york-date");
  let newYorkTime = document.querySelector("#new-york-time");
  let tokyoDate = document.querySelector("#tokyo-date");
  let tokyoTime = document.querySelector("#tokyo-time");
  let hongKongDate = document.querySelector("#hong-kong-date");
  let hongKongTime = document.querySelector("#hong-kong-time");
  momentLocalInfoUpdate();
  momentNewYorkUpdate();
  momentTokyoUpdate();
  momentHongKongkUpdate();
}
setInterval(timeUpdate, 1000);
