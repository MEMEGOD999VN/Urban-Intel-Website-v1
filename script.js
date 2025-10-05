
/* TerraIntel v2 - interactive map and demo charts */

// Initialize map
var map = L.map('mapid', {preferCanvas:true}).setView([21.0285, 105.8542], 11);

// Basemap
var osm = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  maxZoom: 19, attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Function to create GIBS layer
function gibsLayer(layerName, date, tileMatrixSet){
  date = date || '2023-07-01';
  tileMatrixSet = tileMatrixSet || 'GoogleMapsCompatible_Level9';
  var url = 'https://gibs.earthdata.nasa.gov/wmts/epsg3857/best/' + layerName + '/default/' + date + '/' + tileMatrixSet + '/{z}/{y}/{x}.jpg';
  return L.tileLayer(url, {maxZoom:9, attribution:'NASA GIBS'});
}

// Layers
var modisTrue = gibsLayer('MODIS_Terra_CorrectedReflectance_TrueColor','2023-07-01');
var viirsNight = gibsLayer('VIIRS_SNPP_CityLights_2012','2012-01-01');
var modisLST = gibsLayer('MODIS_Terra_L3_Land_Surface_Temp_Day','2023-07-01'); // LST demo
var ndviDemo = gibsLayer('MODIS_Terra_CorrectedReflectance_TrueColor','2023-07-01'); // placeholder for NDVI

var overlays = {
  "MODIS True Color": modisTrue,
  "VIIRS Night Lights": viirsNight,
  "MODIS LST (demo)": modisLST,
  "NDVI (demo)": ndviDemo
};

L.control.layers({"OpenStreetMap":osm}, overlays, {collapsed:false}).addTo(map);

// Legend
var legend = L.control({position:'bottomright'});
legend.onAdd = function(map){
  var div = L.DomUtil.create('div','legend-box');
  div.innerHTML = '<div style="background:#07121a;padding:8px;border-radius:6px;color:#e6f0f6"><strong>TerraIntel Layers</strong><br><small>Toggle satellite layers</small></div>';
  return div;
};
legend.addTo(map);

// Demo KPI values
document.getElementById('kpi-heat').innerText = "12.3 km²";
document.getElementById('kpi-pop').innerText = "18 %";
document.getElementById('kpi-built').innerText = "1.4 km²/yr";

// Charts - demo datasets
// Growth chart
var ctxG = document.getElementById('chartGrowth').getContext('2d');
new Chart(ctxG, {
  type:'line',
  data:{
    labels:['2000','2005','2010','2015','2020','2023'],
    datasets:[{label:'Urban area (km²)',data:[120,180,250,340,420,480],borderColor:'#00d1ff',backgroundColor:'rgba(0,209,255,0.12)',fill:true,tension:0.2}]
  },
  options:{plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#cfeffb'}},y:{ticks:{color:'#cfeffb'}}}}
});

// Nightlight vs Population (scatter demo)
var ctxN = document.getElementById('chartNightPop').getContext('2d');
new Chart(ctxN, {
  type:'scatter',
  data:{
    datasets:[{label:'City sectors',data:[{x:10,y:2000},{x:30,y:8000},{x:50,y:12000},{x:70,y:22000},{x:90,y:40000}],backgroundColor:'#ffb86b'}]
  },
  options:{plugins:{legend:{display:false}},scales:{x:{title:{display:true,text:'Nightlight intensity'},ticks:{color:'#cfeffb'}},y:{title:{display:true,text:'Population'},ticks:{color:'#cfeffb'}}}}
});

// NDVI time series demo
var ctxV = document.getElementById('chartNDVI').getContext('2d');
new Chart(ctxV, {
  type:'line',
  data:{labels:['2018','2019','2020','2021','2022','2023'],datasets:[{label:'NDVI (mean)',data:[0.45,0.48,0.46,0.50,0.52,0.53],borderColor:'#7cffb2',backgroundColor:'rgba(124,255,178,0.12)',fill:true,tension:0.25} ]},
  options:{plugins:{legend:{display:false}},scales:{x:{ticks:{color:'#cfeffb'}},y:{ticks:{color:'#cfeffb'}}}}
});

// Map click - tactical hint popup
map.on('click', function(e){
  var content = '<strong>TerraIntel Tactical Hint</strong><br>Use Landsat time series to detect built-up growth; overlay VIIRS nightlights to prioritize economic hotspots; check NDVI & GPM for agricultural potential.';
  L.popup().setLatLng(e.latlng).setContent(content).openOn(map);
});
