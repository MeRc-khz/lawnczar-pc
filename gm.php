<!DOCTYPE html>
<html>

<head>
  <link rel="stylesheet" href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
    integrity="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=" crossorigin="" />
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"
    integrity="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=" crossorigin=""></script>
  <script>
    var map;
    var london = [51.508742, -0.120850];

    function initialize() {
      map = L.map('googleMap').setView(london, 12);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // Create a Home control
      var homeControl = L.Control.extend({
        onAdd: function (map) {
          var container = L.DomUtil.create('div', 'leaflet-bar leaflet-control leaflet-control-custom');
          container.style.backgroundColor = 'yellow';
          container.style.width = '50px';
          container.style.height = '30px';
          container.style.lineHeight = '30px';
          container.style.textAlign = 'center';
          container.style.cursor = 'pointer';
          container.style.border = '1px solid black';
          container.innerHTML = '<b>Home</b>';

          container.onclick = function () {
            map.setView(london, 12);
          }
          return container;
        }
      });

      map.addControl(new homeControl({ position: 'topright' }));
    }

    window.addEventListener('load', initialize);
  </script>
</head>

<body>
  <div id="googleMap" style="width:500px;height:380px;"></div>
</body>

</html>