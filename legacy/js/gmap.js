window.addEventListener("load", initialize, false);

////////// I HATE GLOBALS /////////////////////////
var urzip = "";
var stopReq = [];
var pinpoint = [];
var czarmap;
var routingControl;
var data;
var member_is_ok = false;
var addy = [];
var winfo = [];
var rArray = [];
var markersLayerGroup;

function initialize() {
  document
    .querySelector("#showdial")
    .addEventListener("click", toggleCanvas, false);
  apiRequest("POST", "/auth/me")
    .then((responseText) => {
      if (responseText != "members_ok") {
        document.querySelector("#lucidlay").style.display = "block";
        document.querySelector("#canvas").style.display = "none";
        document.querySelector("#showdial").style.display = "none";
        document.querySelector("#itinerary").style.display = "none";
        member_is_ok = false;
      } else {
        member_is_ok = true;
        document.querySelector("#lucidlay").style.display = "none";
        document.querySelector("#canvas").style.display = "none";
        document.querySelector("#showdial").style.display = "block";
        document.querySelector("#itinerary").style.display = "block";
      }
    })
    .catch((err) => console.log("Auth check error", err));

  document.querySelector("#map_canvas").style.height = screen.height + "px"; // Ensure px unit

  // Initialize Leaflet Map
  czarmap = L.map("map_canvas").setView([32.7153, -117.1564], 14);

  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution:
      '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
  }).addTo(czarmap);

  markersLayerGroup = L.layerGroup().addTo(czarmap);

  ///////////LET HANDLE IT///////////////////////
  document
    .querySelector("#zipbutton")
    .addEventListener("click", zip_encoder, false);

  /////////////////ROUTING///////////////////////
  // Initialize routing control but don't add waypoints yet
  // routingControl = L.Routing.control({
  //     waypoints: [],
  //     routeWhileDragging: true
  // }).addTo(czarmap);
}

function uRhere() {
  if (!navigator.geolocation) {
    alert("Geolocation is not available on this device");
  } else {
    navigator.geolocation.getCurrentPosition(function (mii) {
      urMark(mii.coords.latitude, mii.coords.longitude);
    });
  }
}

function zip_encoder() {
  if (member_is_ok === false) {
    document.querySelector("#canvas").style.display = "block";
  }
  document.querySelector("#zipdiv").style.display = "none";

  urzip = document.querySelector("#zipput").value;

  // Use Nominatim for Geocoding
  fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      urzip
    )}`
  )
    .then((response) => response.json())
    .then((data) => {
      if (data && data.length > 0) {
        var lat = parseFloat(data[0].lat);
        var lon = parseFloat(data[0].lon);
        czarmap.setView([lat, lon], 14);
        uRhere();
      } else {
        console.log("Geocoding failed");
      }
    })
    .catch((error) => console.log("Error:", error));

  hr_pins();
  pencode();
}

////////////////call for addresses and JSON encode address list object received from php query and push into an array////////////////////////////
function hr_pins() {
  document.querySelector("#zipbutton").style.display = "none";

  fetch("scripts/czmap_data.php")
    .then((response) => response.json())
    .then((jsonData) => {
      pinpoint = [];
      data = jsonData;
      for (var obj in data) {
        pinpoint.push(
          data[obj].address +
            " " +
            data[obj].city +
            ", " +
            data[obj].state +
            " " +
            data[obj].zip
        );
        winfo.push(createObj("title", data[obj].name, "info", data[obj].infoz));
      }
    })
    .catch((err) => console.error("Error loading map data", err));
}

//////////////////////////////////////////geoencode pinpoint array into map api location objects///////////////////////////////////
function pencode() {
  // Note: OpenStreetMap usage policy limits heavy usage. Batch geocoding client-side is discouraged.
  // Ideally, coordinates should be stored in the DB. For now, we process sequentially with delay if needed.

  // Simple recursive function to handle rate limiting or just simple sequential fetch
  processGeocode(0);
}

function processGeocode(i) {
  if (i >= pinpoint.length) {
    makemark(addy);
    return;
  }

  fetch(
    `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
      pinpoint[i]
    )}`
  )
    .then((response) => response.json())
    .then((results) => {
      if (results && results.length > 0) {
        // Format compatible with our makemark function
        // We need to attach the original index to match winfo
        results[0].originalIndex = i;
        addy.push(results[0]);
      }
      // Delay to be nice to Nominatim API (1 second)
      setTimeout(() => processGeocode(i + 1), 1000);
    })
    .catch((err) => {
      console.error(err);
      processGeocode(i + 1);
    });
}

function urMark(gpslat, gpslng) {
  var latLng = [gpslat, gpslng];
  // rArray.push(latLng); // Routing array
  L.marker(latLng).addTo(czarmap).bindPopup("You Are Here!").openPopup();
}

////drops markers on the map and makes click event handler for routes//////////////////////////////////
function makemark(loc) {
  var group = new L.featureGroup();

  for (var i = 0; i < loc.length; i++) {
    var lat = parseFloat(loc[i].lat);
    var lon = parseFloat(loc[i].lon);
    var originalIndex = loc[i].originalIndex; // We stored this to match winfo

    var infohtml = "<h3>" + winfo[originalIndex].title + "</h3>";
    infohtml +=
      "<button class='popup-btn' id='addbtn-" +
      i +
      "' data-lat='" +
      lat +
      "' data-lon='" +
      lon +
      "'>Add</button>";
    // infohtml += "<button class='popup-btn' id='delbtn-" + i + "'>Delete</button>";
    // infohtml += "<button class='popup-btn' id='rstbtn-" + i + "'>Reset</button>";
    infohtml += "<p>" + winfo[originalIndex].info + "</p>";

    var marker = L.marker([lat, lon]).addTo(markersLayerGroup);
    marker.bindPopup(infohtml);

    marker.on("popupopen", function (e) {
      // Attach event listeners after popup is opened (DOM exists)
      // Using delegation or finding specific IDs
      var contentNode = e.popup._contentNode;
      var btns = contentNode.querySelectorAll(".popup-btn");
      btns.forEach((btn) => {
        btn.addEventListener("click", function (evt) {
          if (evt.target.innerText === "Add") {
            addRoute(
              evt.target.getAttribute("data-lat"),
              evt.target.getAttribute("data-lon")
            );
          }
        });
      });
    });

    group.addLayer(marker);
  }

  if (loc.length > 0) {
    czarmap.fitBounds(group.getBounds());
  }
}

function addRoute(lat, lon) {
  // Simple routing implementation: Using Leaflet Routing Machine
  var wp = L.latLng(lat, lon);

  if (!routingControl) {
    routingControl = L.Routing.control({
      waypoints: [
        wp, // Start with this point? Or need a start point?
      ],
      routeWhileDragging: true,
    }).addTo(czarmap);
  } else {
    routingControl.spliceWaypoints(routingControl.getWaypoints().length, 0, wp);
  }
}

function createObj(name1, val1, name2, val2) {
  var jstr = '{"' + name1 + '":"' + val1 + '","' + name2 + '":"' + val2 + '"}';
  return JSON.parse(jstr);
}
