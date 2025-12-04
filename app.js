
// Rebuilt app.js
const stateMeta = {
  Alabama: { abbr: "AL", capital: "Montgomery", city: "Birmingham", population: 4903185, area: 135767, postal: "35004-36925" },
  Alaska: { abbr: "AK", capital: "Juneau", city: "Anchorage", population: 733391, area: 1717856, postal: "99501-99950" },
  Arizona: { abbr: "AZ", capital: "Phoenix", city: "Phoenix", population: 7151502, area: 295234, postal: "85001-86556" },
  Arkansas: { abbr: "AR", capital: "Little Rock", city: "Little Rock", population: 3011524, area: 137732, postal: "71601-72959, 75502" },
  California: { abbr: "CA", capital: "Sacramento", city: "Los Angeles", population: 39538223, area: 423967, postal: "90001-96162" },
  Colorado: { abbr: "CO", capital: "Denver", city: "Denver", population: 5773714, area: 269601, postal: "80001-81658" },
  Connecticut: { abbr: "CT", capital: "Hartford", city: "Bridgeport", population: 3605944, area: 14357, postal: "06001-06928" },
  Delaware: { abbr: "DE", capital: "Dover", city: "Wilmington", population: 989948, area: 6446, postal: "19701-19980" },
  "District of Columbia": { abbr: "DC", capital: "Washington", city: "Washington", population: 689545, area: 177, postal: "20001-20599" },
  Florida: { abbr: "FL", capital: "Tallahassee", city: "Jacksonville", population: 21538187, area: 170312, postal: "32003-34997" },
  Georgia: { abbr: "GA", capital: "Atlanta", city: "Atlanta", population: 10711908, area: 153910, postal: "30002-39901" },
  Hawaii: { abbr: "HI", capital: "Honolulu", city: "Honolulu", population: 1455271, area: 28313, postal: "96701-96898" },
  Idaho: { abbr: "ID", capital: "Boise", city: "Boise", population: 1839106, area: 216443, postal: "83201-83877" },
  Illinois: { abbr: "IL", capital: "Springfield", city: "Chicago", population: 12812508, area: 149995, postal: "60001-62999" },
  Indiana: { abbr: "IN", capital: "Indianapolis", city: "Indianapolis", population: 6785528, area: 94326, postal: "46001-47997" },
  Iowa: { abbr: "IA", capital: "Des Moines", city: "Des Moines", population: 3190369, area: 145746, postal: "50001-52809" },
  Kansas: { abbr: "KS", capital: "Topeka", city: "Wichita", population: 2937880, area: 213100, postal: "66002-67954" },
  Kentucky: { abbr: "KY", capital: "Frankfort", city: "Louisville", population: 4505836, area: 104656, postal: "40003-42788" },
  Louisiana: { abbr: "LA", capital: "Baton Rouge", city: "New Orleans", population: 4657757, area: 135659, postal: "70001-71497" },
  Maine: { abbr: "ME", capital: "Augusta", city: "Portland", population: 1362359, area: 91633, postal: "03901-04992" },
  Maryland: { abbr: "MD", capital: "Annapolis", city: "Baltimore", population: 6177224, area: 32131, postal: "20601-21930" },
  Massachusetts: { abbr: "MA", capital: "Boston", city: "Boston", population: 7029917, area: 27336, postal: "01001-02791, 05501-05544" },
  Michigan: { abbr: "MI", capital: "Lansing", city: "Detroit", population: 10077331, area: 250487, postal: "48001-49971" },
  Minnesota: { abbr: "MN", capital: "Saint Paul", city: "Minneapolis", population: 5706494, area: 225163, postal: "55001-56763" },
  Mississippi: { abbr: "MS", capital: "Jackson", city: "Jackson", population: 2961279, area: 125438, postal: "38601-39776" },
  Missouri: { abbr: "MO", capital: "Jefferson City", city: "Kansas City", population: 6154913, area: 180540, postal: "63001-65899" },
  Montana: { abbr: "MT", capital: "Helena", city: "Billings", population: 1084225, area: 380831, postal: "59001-59937" },
  Nebraska: { abbr: "NE", capital: "Lincoln", city: "Omaha", population: 1961504, area: 200330, postal: "68001-69367" },
  Nevada: { abbr: "NV", capital: "Carson City", city: "Las Vegas", population: 3104614, area: 286380, postal: "88901-89883" },
  "New Hampshire": { abbr: "NH", capital: "Concord", city: "Manchester", population: 1377529, area: 24214, postal: "03031-03897" },
  "New Jersey": { abbr: "NJ", capital: "Trenton", city: "Newark", population: 9288994, area: 22591, postal: "07001-08989" },
  "New Mexico": { abbr: "NM", capital: "Santa Fe", city: "Albuquerque", population: 2117522, area: 314917, postal: "87001-88441" },
  "New York": { abbr: "NY", capital: "Albany", city: "New York City", population: 20201249, area: 141297, postal: "00501-00544, 10001-14925" },
  "North Carolina": { abbr: "NC", capital: "Raleigh", city: "Charlotte", population: 10439388, area: 139391, postal: "27006-28909" },
  "North Dakota": { abbr: "ND", capital: "Bismarck", city: "Fargo", population: 779094, area: 183108, postal: "58001-58856" },
  Ohio: { abbr: "OH", capital: "Columbus", city: "Columbus", population: 11799448, area: 116098, postal: "43001-45999" },
  Oklahoma: { abbr: "OK", capital: "Oklahoma City", city: "Oklahoma City", population: 3959353, area: 181037, postal: "73001-74966" },
  Oregon: { abbr: "OR", capital: "Salem", city: "Portland", population: 4237256, area: 254799, postal: "97001-97920" },
  Pennsylvania: { abbr: "PA", capital: "Harrisburg", city: "Philadelphia", population: 13002700, area: 119280, postal: "15001-19640" },
  "Rhode Island": { abbr: "RI", capital: "Providence", city: "Providence", population: 1097379, area: 4001, postal: "02801-02940" },
  "South Carolina": { abbr: "SC", capital: "Columbia", city: "Charleston", population: 5118425, area: 82933, postal: "29001-29945" },
  "South Dakota": { abbr: "SD", capital: "Pierre", city: "Sioux Falls", population: 886667, area: 199729, postal: "57001-57799" },
  Tennessee: { abbr: "TN", capital: "Nashville", city: "Nashville", population: 6910840, area: 109153, postal: "37010-38589" },
  Texas: { abbr: "TX", capital: "Austin", city: "Houston", population: 29145505, area: 695662, postal: "73301-88595" },
  Utah: { abbr: "UT", capital: "Salt Lake City", city: "Salt Lake City", population: 3271616, area: 219887, postal: "84001-84791" },
  Vermont: { abbr: "VT", capital: "Montpelier", city: "Burlington", population: 643077, area: 24906, postal: "05001-05907" },
  Virginia: { abbr: "VA", capital: "Richmond", city: "Virginia Beach", population: 8631393, area: 110787, postal: "20101-24658" },
  Washington: { abbr: "WA", capital: "Olympia", city: "Seattle", population: 7705281, area: 184661, postal: "98001-99403" },
  "West Virginia": { abbr: "WV", capital: "Charleston", city: "Charleston", population: 1793716, area: 62756, postal: "24701-26886" },
  Wisconsin: { abbr: "WI", capital: "Madison", city: "Milwaukee", population: 5893718, area: 169635, postal: "53001-54990" },
  Wyoming: { abbr: "WY", capital: "Cheyenne", city: "Cheyenne", population: 576851, area: 253600, postal: "82001-83128" },
};

const zipRanges = [
  { name: "Alabama", ranges: [[35004, 36925]] },
  { name: "Alaska", ranges: [[99501, 99950]] },
  { name: "Arizona", ranges: [[85001, 86556]] },
  { name: "Arkansas", ranges: [[71601, 72959], [75502, 75502]] },
  { name: "California", ranges: [[90001, 96162]] },
  { name: "Colorado", ranges: [[80001, 81658]] },
  { name: "Connecticut", ranges: [[6001, 6928]] },
  { name: "Delaware", ranges: [[19701, 19980]] },
  { name: "District of Columbia", ranges: [[20001, 20599]] },
  { name: "Florida", ranges: [[32003, 34997]] },
  { name: "Georgia", ranges: [[30002, 39901]] },
  { name: "Hawaii", ranges: [[96701, 96898]] },
  { name: "Idaho", ranges: [[83201, 83877]] },
  { name: "Illinois", ranges: [[60001, 62999]] },
  { name: "Indiana", ranges: [[46001, 47997]] },
  { name: "Iowa", ranges: [[50001, 52809]] },
  { name: "Kansas", ranges: [[66002, 67954]] },
  { name: "Kentucky", ranges: [[40003, 42788]] },
  { name: "Louisiana", ranges: [[70001, 71497]] },
  { name: "Maine", ranges: [[3901, 4992]] },
  { name: "Maryland", ranges: [[20601, 21930]] },
  { name: "Massachusetts", ranges: [[1001, 2791], [5501, 5544]] },
  { name: "Michigan", ranges: [[48001, 49971]] },
  { name: "Minnesota", ranges: [[55001, 56763]] },
  { name: "Mississippi", ranges: [[38601, 39776]] },
  { name: "Missouri", ranges: [[63001, 65899]] },
  { name: "Montana", ranges: [[59001, 59937]] },
  { name: "Nebraska", ranges: [[68001, 69367]] },
  { name: "Nevada", ranges: [[88901, 89883]] },
  { name: "New Hampshire", ranges: [[3031, 3897]] },
  { name: "New Jersey", ranges: [[7001, 8989]] },
  { name: "New Mexico", ranges: [[87001, 88441]] },
  { name: "New York", ranges: [[501, 544], [10001, 14925]] },
  { name: "North Carolina", ranges: [[27006, 28909]] },
  { name: "North Dakota", ranges: [[58001, 58856]] },
  { name: "Ohio", ranges: [[43001, 45999]] },
  { name: "Oklahoma", ranges: [[73001, 74966]] },
  { name: "Oregon", ranges: [[97001, 97920]] },
  { name: "Pennsylvania", ranges: [[15001, 19640]] },
  { name: "Rhode Island", ranges: [[2801, 2940]] },
  { name: "South Carolina", ranges: [[29001, 29945]] },
  { name: "South Dakota", ranges: [[57001, 57799]] },
  { name: "Tennessee", ranges: [[37010, 38589]] },
  { name: "Texas", ranges: [[73301, 88595]] },
  { name: "Utah", ranges: [[84001, 84791]] },
  { name: "Vermont", ranges: [[5001, 5907]] },
  { name: "Virginia", ranges: [[20101, 24658]] },
  { name: "Washington", ranges: [[98001, 99403]] },
  { name: "West Virginia", ranges: [[24701, 26886]] },
  { name: "Wisconsin", ranges: [[53001, 54990]] },
  { name: "Wyoming", ranges: [[82001, 83128]] },
];
const stateZh = {
  Alabama: "阿拉巴马州",
  Alaska: "阿拉斯加州",
  Arizona: "亚利桑那州",
  Arkansas: "阿肯色州",
  California: "加利福尼亚州",
  Colorado: "科罗拉多州",
  Connecticut: "康涅狄格州",
  Delaware: "特拉华州",
  "District of Columbia": "哥伦比亚特区",
  Florida: "佛罗里达州",
  Georgia: "佐治亚州",
  Hawaii: "夏威夷州",
  Idaho: "爱达荷州",
  Illinois: "伊利诺伊州",
  Indiana: "印第安纳州",
  Iowa: "爱荷华州",
  Kansas: "堪萨斯州",
  Kentucky: "肯塔基州",
  Louisiana: "路易斯安那州",
  Maine: "缅因州",
  Maryland: "马里兰州",
  Massachusetts: "马萨诸塞州",
  Michigan: "密歇根州",
  Minnesota: "明尼苏达州",
  Mississippi: "密西西比州",
  Missouri: "密苏里州",
  Montana: "蒙大拿州",
  Nebraska: "内布拉斯加州",
  Nevada: "内华达州",
  "New Hampshire": "新罕布什尔州",
  "New Jersey": "新泽西州",
  "New Mexico": "新墨西哥州",
  "New York": "纽约州",
  "North Carolina": "北卡罗来纳州",
  "North Dakota": "北达科他州",
  Ohio: "俄亥俄州",
  Oklahoma: "俄克拉何马州",
  Oregon: "俄勒冈州",
  Pennsylvania: "宾夕法尼亚州",
  "Rhode Island": "罗得岛州",
  "South Carolina": "南卡罗来纳州",
  "South Dakota": "南达科他州",
  Tennessee: "田纳西州",
  Texas: "得克萨斯州",
  Utah: "犹他州",
  Vermont: "佛蒙特州",
  Virginia: "弗吉尼亚州",
  Washington: "华盛顿州",
  "West Virginia": "西弗吉尼亚州",
  Wisconsin: "威斯康星州",
  Wyoming: "怀俄明州",
};

const cityZh = {
  "New York": "纽约",
  "Los Angeles": "洛杉矶",
  Chicago: "芝加哥",
  Houston: "休斯顿",
  Phoenix: "菲尼克斯",
  Philadelphia: "费城",
  "San Antonio": "圣安东尼奥",
  "San Diego": "圣迭戈",
  Dallas: "达拉斯",
  "San Jose": "圣何塞",
  Austin: "奥斯汀",
  Jacksonville: "杰克逊维尔",
  Columbus: "哥伦布",
  Charlotte: "夏洛特",
  "San Francisco": "旧金山",
  Indianapolis: "印第安纳波利斯",
  Seattle: "西雅图",
  Denver: "丹佛",
  Washington: "华盛顿",
};

const densityBreaks = [0, 20, 50, 100, 200, 500, 1000];
const layerIndex = new Map();
let geojsonLayer;
let selectedLayer;
let activeRangeIndex = null;
let currentZipLayers = [];
let currentZipMarker = null;
let cityDataReady = false;
const stateCities = {};
const cityMarkers = new Map();
let warehouseMarkers = [];
let currentWarehouseHighlight = null;
const reverseCache = new Map();
const WAREHOUSE_KEY = "us-map-warehouses-v1";
let cityLookup = [];
const map = L.map("map", {
  zoomSnap: 0.25,
  minZoom: 3,
  maxZoom: 12,
  zoomControl: false,
  worldCopyJump: true,
}).setView([38, -96], 4);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap",
  maxZoom: 19,
  opacity: 0.7,
}).addTo(map);

L.control.zoom({ position: "topright" }).addTo(map);
L.control.scale({ position: "bottomleft" }).addTo(map);

const fullscreenBtn = document.getElementById("fullscreenBtn");
const warehouseModal = document.getElementById("warehouseModal");
const warehouseOpenBtn = document.getElementById("warehouseOpenBtn");
const warehouseCloseBtn = document.getElementById("warehouseCloseBtn");
const warehouseAddBtn = document.getElementById("warehouseAddBtn");
const warehouseZipInput = document.getElementById("warehouseZip");
const warehouseLabelInput = document.getElementById("warehouseLabel");
const warehouseListEl = document.getElementById("warehouseList");
const warehouseBackdrop = warehouseModal?.querySelector(".modal-backdrop");
const stateSearchInput = document.getElementById("stateSearch");
const stateSearchBtn = document.getElementById("stateSearchBtn");
const citySearchInput = document.getElementById("citySearch");
const citySearchBtn = document.getElementById("citySearchBtn");
const zipSearchInput = document.getElementById("zipSearch");
const zipSearchBtn = document.getElementById("zipSearchBtn");
if (fullscreenBtn)
  fullscreenBtn.addEventListener("click", () => {
    const mapEl = document.getElementById("map");
    if (!mapEl) return;
    if (!document.fullscreenElement) {
      mapEl.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

loadGeoJSON()
  .then((data) => {
    geojsonLayer = L.geoJSON(data, {
      style: featureStyle,
      onEachFeature,
    }).addTo(map);

    buildLegend();
    populateStateOptions();
    locateStateByName("California");
    loadCityDataset();
    loadWarehousesFromStorage();
  })
  .catch((err) => {
    console.error("GeoJSON 加载失败：", err);
    flashMessage("无法加载地图数据，请检查网络或本地文件。");
  });

async function loadGeoJSON() {
  const fetchRemote = async () => {
    const remote = await fetch("https://raw.githubusercontent.com/PublicaMundi/MappingAPI/master/data/geojson/us-states.json");
    if (!remote.ok) throw new Error(`remote fetch error ${remote.status}`);
    return remote.json();
  };

  if (location.protocol === "file:") return fetchRemote();

  try {
    const local = await fetch("./data/us-states.geojson");
    if (!local.ok) throw new Error(`local fetch error ${local.status}`);
    return await local.json();
  } catch (e) {
    console.warn("本地加载失败，尝试远程数据源", e);
    return fetchRemote();
  }
}

async function loadCityDataset() {
  const fetchRemote = () =>
    fetch("https://raw.githubusercontent.com/plotly/datasets/master/us-cities-top-1k.csv").then((r) => {
      if (!r.ok) throw new Error(`cities remote ${r.status}`);
      return r.text();
    });
  const fetchLocal = () =>
    fetch("./data/us-cities-top-1k.csv").then((r) => {
      if (!r.ok) throw new Error(`cities local ${r.status}`);
      return r.text();
    });
  try {
    const text = location.protocol === "file:" ? await fetchRemote() : await fetchLocal().catch(fetchRemote);
    parseCityCSV(text);
    cityDataReady = true;
    if (selectedLayer) updateCityList(selectedLayer.feature.properties.name);
  } catch (err) {
    console.warn("城市数据加载失败", err);
    cityDataReady = false;
  }
}

function featureStyle(feature) {
  const name = feature.properties.name;
  const density = feature.properties.density ?? computeDensity(name);
  return {
    weight: 1.2,
    color: "#ffffff",
    dashArray: "3 3",
    opacity: 0.9,
    fillColor: getColor(density),
    fillOpacity: getOpacity(density),
  };
}

function getColor(value) {
  if (value > 1000) return "#1e3a8a";
  if (value > 500) return "#1d4ed8";
  if (value > 200) return "#2563eb";
  if (value > 100) return "#3b82f6";
  if (value > 50) return "#60a5fa";
  if (value > 20) return "#93c5fd";
  return "#e6f2ff";
}

function getOpacity(value) {
  const idx = getRangeIndex(value);
  const steps = [0, 0.1, 0.2, 0.28, 0.36, 0.44, 0.54];
  return steps[Math.min(idx, steps.length - 1)];
}

function parseCityCSV(text) {
  const rows = text.trim().split(/\r?\n/).slice(1);
  rows.forEach((row) => {
    const [city, state, popStr, latStr, lonStr] = row.split(",");
    const pop = Number(popStr);
    const lat = Number(latStr);
    const lon = Number(lonStr);
    if (!city || !state || Number.isNaN(pop) || Number.isNaN(lat) || Number.isNaN(lon)) return;
    const arr = stateCities[state] || [];
    arr.push({ city, state, population: pop, lat, lon });
    stateCities[state] = arr;
    cityLookup.push({ city, state, population: pop, lat, lon });
  });
  Object.keys(stateCities).forEach((state) => {
    stateCities[state] = stateCities[state].sort((a, b) => b.population - a.population).slice(0, 5);
  });
  populateCityOptions();
}

function onEachFeature(feature, layer) {
  const name = feature.properties.name;
  layerIndex.set(name.toLowerCase(), layer);
  layer._density = feature.properties.density ?? computeDensity(name);
  layer.on({
    mouseover: () => highlightLayer(layer, false),
    mouseout: () => resetLayer(layer),
    click: () => selectLayer(layer, true),
    dblclick: (e) => {
      L.DomEvent.stopPropagation(e);
      selectLayer(layer, true);
      map.setView(e.latlng, Math.min(map.getZoom() + 1, 10));
    },
  });
  addStateLabel(name, layer);
}

function highlightLayer(layer, isSelect) {
  const density = layer._density ?? 0;
  layer.setStyle({
    weight: isSelect ? 2.5 : 1.8,
    color: "#f8fafc",
    fillOpacity: Math.min(getOpacity(density) + 0.4, 0.82),
  });
  layer.bringToFront();
}

function resetLayer(layer) {
  if (selectedLayer === layer) return;
  geojsonLayer.resetStyle(layer);
}

function selectLayer(layer, shouldZoom) {
  if (selectedLayer && selectedLayer !== layer) geojsonLayer.resetStyle(selectedLayer);
  selectedLayer = layer;
  highlightLayer(layer, true);
  clearCityMarkers();
  const name = layer.feature.properties.name;
  const meta = stateMeta[name];
  const density = layer.feature.properties.density ?? computeDensity(name);
  updateInfoCard(name, meta, density);
  if (shouldZoom) map.fitBounds(layer.getBounds(), { padding: [18, 18] });
}

function computeDensity(name) {
  const meta = stateMeta[name];
  if (!meta || !meta.area) return 0;
  return meta.population / meta.area;
}

function addStateLabel(name, layer) {
  const meta = stateMeta[name];
  const center = layer.getBounds().getCenter();
  const zip = meta?.postal ? `<span class="sub zip">${meta.postal.split(",")[0]}</span>` : "";
  const label = L.divIcon({
    className: "state-label",
    html: `<div>${meta?.abbr || name}${zip}</div>`,
    iconSize: [80, 26],
    iconAnchor: [40, 13],
  });
  L.marker(center, { icon: label, interactive: false }).addTo(map);
}
function populateStateOptions() {
  const list = document.getElementById("stateOptions");
  list.innerHTML = "";
  Object.keys(stateMeta)
    .sort()
    .forEach((name) => {
      const option = document.createElement("option");
      option.value = `${name} (${stateMeta[name].abbr})`;
      list.appendChild(option);
    });
}

function populateCityOptions() {
  const list = document.getElementById("cityOptions");
  if (!list) return;
  list.innerHTML = "";
  const names = Array.from(new Set(cityLookup.map((c) => c.city))).sort();
  names.forEach((name) => {
    const option = document.createElement("option");
    option.value = name;
    list.appendChild(option);
  });
}

function normalizeStateName(input) {
  if (!input) return null;
  const clean = input.trim().toLowerCase();
  const entry = Object.entries(stateMeta).find(
    ([name, meta]) =>
      name.toLowerCase() === clean ||
      meta.abbr.toLowerCase() === clean ||
      clean === `${name.toLowerCase()} (${meta.abbr.toLowerCase()})`
  );
  return entry ? entry[0] : null;
}

function locateStateByName(input) {
  const name = normalizeStateName(input);
  if (!name) {
    flashMessage("未找到对应的州名称/简称");
    return;
  }
  const layer = layerIndex.get(name.toLowerCase());
  if (!layer) {
    flashMessage("地图数据中未包含该州");
    return;
  }
  selectLayer(layer, true);
}

function locateStateByZip(zip) {
  highlightZipPrefix(zip, { autoZoom: true, alert: true, dropMarker: true });
}

function locateCityByName(input) {
  const name = (input || "").trim().toLowerCase();
  if (!name) {
    flashMessage("请输入城市名称");
    return;
  }
  if (!cityDataReady || !cityLookup.length) {
    flashMessage("城市数据未加载");
    return;
  }
  const match = cityLookup.find((c) => c.city.toLowerCase() === name);
  if (!match) {
    flashMessage("未找到对应城市");
    return;
  }
  locateStateByName(match.state);
  focusCity(match);
}

function updateInfoCard(name, meta = {}, density) {
  const defaultText = "选择或搜索一个州";
  document.getElementById("infoName").textContent = name ? `${name} (${stateZh[name] || name})` : defaultText;
  document.getElementById("infoAbbr").textContent = meta.abbr || "-";
  document.getElementById("infoNameZh").textContent = stateZh[name] || "-";
  document.getElementById("infoCapital").textContent = meta.capital || "-";
  document.getElementById("infoCity").textContent = meta.city ? `${meta.city} (${cityZh[meta.city] || meta.city})` : "-";
  document.getElementById("infoPopulation").textContent = meta.population ? meta.population.toLocaleString() : "-";
  document.getElementById("infoArea").textContent = meta.area ? meta.area.toLocaleString() : "-";
  document.getElementById("infoDensity").textContent = density ? density.toFixed(1) + " / km²" : "-";
  document.getElementById("infoZip").textContent = meta.postal || "-";
  updateCityList(name);
}

function updateCityList(stateName) {
  const container = document.getElementById("cityList");
  container.innerHTML = "";
  const list = stateCities[stateName];
  if (!cityDataReady) {
    container.textContent = "城市数据加载中...";
    return;
  }
  if (!list || !list.length) {
    container.textContent = "未找到城市数据";
    return;
  }
  list.forEach((item) => {
    const btn = document.createElement("button");
    btn.className = "city-pill";
    const cityCn = cityZh[item.city] || item.city;
    btn.textContent = `${item.city} (${cityCn}) · ${item.population.toLocaleString()}`;
    btn.addEventListener("click", () => focusCity(item));
    container.appendChild(btn);
  });
}

function focusCity(city) {
  clearCityMarkers();
  const key = `${city.city}-${city.state}`;
  let marker = cityMarkers.get(key);
  if (!marker) {
    marker = L.circleMarker([city.lat, city.lon], {
      radius: 7,
      color: "#f59e0b",
      fillColor: "#fbbf24",
      fillOpacity: 0.9,
      weight: 2,
    }).addTo(map);
    marker.bindPopup(`<strong>${city.city} (${cityZh[city.city] || city.city})</strong><br/>州：${city.state}<br/>人口：${city.population.toLocaleString()}`);
    cityMarkers.set(key, marker);
  }
  marker.openPopup();
  map.setView([city.lat, city.lon], Math.max(map.getZoom(), 7));
}

function clearCityMarkers() {
  cityMarkers.forEach((m) => map.removeLayer(m));
  cityMarkers.clear();
}
function buildLegend() {
  const legendEl = document.getElementById("legend");
  const labelsEl = document.getElementById("legendLabels");
  legendEl.innerHTML = "";
  labelsEl.innerHTML = "";
  for (let i = 0; i < densityBreaks.length - 1; i++) {
    const min = densityBreaks[i];
    const max = densityBreaks[i + 1];
    const div = document.createElement("div");
    div.className = "legend-step";
    div.style.background = getColor((min + max) / 2);
    div.dataset.range = i;
    div.title = `${min} - ${max}${i === densityBreaks.length - 2 ? "+" : ""} / km²`;
    div.addEventListener("mouseenter", () => highlightRange(i));
    div.addEventListener("mouseleave", clearRangeHighlight);
    div.addEventListener("click", () => zoomToRange(i));
    legendEl.appendChild(div);
  }
  labelsEl.innerHTML = `<span>${densityBreaks[0]}</span><span>${densityBreaks[densityBreaks.length - 1]}+ / km²</span>`;
}

function flashMessage(msg) {
  const hint = document.querySelector(".hint");
  if (!hint) return;
  const original = hint.textContent;
  hint.textContent = msg;
  hint.style.color = "#f87171";
  setTimeout(() => {
    hint.textContent = original;
    hint.style.color = "var(--muted)";
  }, 2000);
}

if (stateSearchBtn) stateSearchBtn.addEventListener("click", () => locateStateByName(stateSearchInput.value));
if (zipSearchBtn) zipSearchBtn.addEventListener("click", () => locateStateByZip(zipSearchInput.value));

if (stateSearchInput)
  stateSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") locateStateByName(stateSearchInput.value);
  });

if (zipSearchInput) {
  zipSearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") locateStateByZip(zipSearchInput.value);
  });
  zipSearchInput.addEventListener("input", () =>
    highlightZipPrefix(zipSearchInput.value, { autoZoom: false, alert: false, dropMarker: false })
  );
}

if (citySearchBtn) citySearchBtn.addEventListener("click", () => locateCityByName(citySearchInput.value));
if (citySearchInput)
  citySearchInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") locateCityByName(citySearchInput.value);
  });

if (warehouseOpenBtn) warehouseOpenBtn.addEventListener("click", openWarehouseModal);
if (warehouseCloseBtn) warehouseCloseBtn.addEventListener("click", closeWarehouseModal);
if (warehouseBackdrop) warehouseBackdrop.addEventListener("click", closeWarehouseModal);
if (warehouseAddBtn) warehouseAddBtn.addEventListener("click", addWarehouse);
if (warehouseZipInput)
  warehouseZipInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addWarehouse();
  });
if (warehouseLabelInput)
  warehouseLabelInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addWarehouse();
  });

function openWarehouseModal() {
  if (!warehouseModal) return;
  warehouseModal.classList.remove("hidden");
  setTimeout(() => warehouseZipInput?.focus(), 50);
}

function closeWarehouseModal() {
  if (!warehouseModal) return;
  warehouseModal.classList.add("hidden");
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && warehouseModal && !warehouseModal.classList.contains("hidden")) {
    closeWarehouseModal();
  }
});

function getRangeIndex(value) {
  for (let i = 0; i < densityBreaks.length - 1; i++) {
    if (value >= densityBreaks[i] && value < densityBreaks[i + 1]) return i;
  }
  return densityBreaks.length - 2;
}

function highlightRange(rangeIdx) {
  if (!geojsonLayer) return;
  activeRangeIndex = rangeIdx;
  geojsonLayer.eachLayer((layer) => {
    const d = layer._density ?? 0;
    const idx = getRangeIndex(d);
    if (idx === rangeIdx) {
      layer.setStyle({
        fillOpacity: Math.min(getOpacity(d) + 0.25, 0.75),
        weight: 2,
        color: "#ffffff",
      });
      layer.bringToFront();
    } else if (layer !== selectedLayer) {
      geojsonLayer.resetStyle(layer);
    }
  });
}

function clearRangeHighlight() {
  if (!geojsonLayer) return;
  activeRangeIndex = null;
  geojsonLayer.eachLayer((layer) => {
    if (layer !== selectedLayer) {
      geojsonLayer.resetStyle(layer);
    }
  });
  if (selectedLayer) highlightLayer(selectedLayer, true);
}

function zoomToRange(rangeIdx) {
  if (!geojsonLayer) return;
  const matches = [];
  geojsonLayer.eachLayer((layer) => {
    const d = layer._density ?? 0;
    const idx = getRangeIndex(d);
    if (idx === rangeIdx) matches.push(layer);
  });
  if (!matches.length) {
    flashMessage("当前分级暂无州域");
    return;
  }
  highlightRange(rangeIdx);
  const combined = matches.slice(1).reduce((bounds, layer) => bounds.extend(layer.getBounds()), matches[0].getBounds().pad(0));
  map.fitBounds(combined, { padding: [18, 18] });
}
function findStatesByZipPrefix(input) {
  const clean = String(input || "").replace(/\D/g, "").slice(0, 5);
  if (!clean) return [];
  return zipRanges
    .filter(({ ranges }) => ranges.some(([s, e]) => rangeMatchesPrefix(clean, s, e)))
    .map((item) => item.name);
}

function rangeMatchesPrefix(prefix, start, end) {
  const len = prefix.length;
  const pNum = Number(prefix);
  const sNum = Number(String(start).padStart(5, "0").slice(0, len));
  const eNum = Number(String(end).padStart(5, "0").slice(0, len));
  return pNum >= sNum && pNum <= eNum;
}

function highlightZipPrefix(prefix, { autoZoom, alert, dropMarker }) {
  if (!geojsonLayer) return;
  const clean = String(prefix || "").replace(/\D/g, "").slice(0, 5);
  clearZipHighlight();
  if (!clean) return;
  if (activeRangeIndex !== null) {
    activeRangeIndex = null;
    clearRangeHighlight();
  }
  const names = findStatesByZipPrefix(clean);
  const layers = names.map((n) => layerIndex.get(n.toLowerCase())).filter(Boolean);
  if (!layers.length) {
  if (alert) flashMessage("未匹配到邮编所属的州");
    return;
  }
  currentZipLayers = layers;
  layers.forEach((layer) => {
    const d = layer._density ?? 0;
    layer.setStyle({
      fillOpacity: Math.min(getOpacity(d) + 0.35, 0.85),
      weight: 2.2,
      color: "#ffffff",
    });
    layer.bringToFront();
  });
  if (autoZoom) {
    if (layers.length === 1) selectLayer(layers[0], true);
    else {
      const combined = layers.slice(1).reduce((b, layer) => b.extend(layer.getBounds()), layers[0].getBounds().pad(0));
      map.fitBounds(combined, { padding: [18, 18] });
    }
  }
  if (dropMarker && clean.length === 5) dropZipMarker(clean, layers);
}

function clearZipHighlight() {
  if (!geojsonLayer || !currentZipLayers.length) return;
  currentZipLayers.forEach((layer) => {
    if (layer !== selectedLayer) geojsonLayer.resetStyle(layer);
  });
  currentZipLayers = [];
  if (selectedLayer) highlightLayer(selectedLayer, true);
  clearZipMarker();
}

function dropZipMarker(zip, layers) {
  clearZipMarker();
  const target = layers[0];
  const center = target.getBounds().getCenter();
  const stateName = target.feature.properties.name;
  const marker = L.marker(center, { title: `ZIP ${zip}`, riseOnHover: true }).addTo(map);
  marker.bindPopup(`<strong>ZIP: ${zip}</strong><br/>州：${stateName}<br/><span style="color:#94a3b8;">点击获取详细位置...</span>`, { autoClose: true });
  marker.on("click", () => handleReverseGeocode(marker, zip, stateName));
  currentZipMarker = marker;
}

function clearZipMarker() {
  if (currentZipMarker) {
    map.removeLayer(currentZipMarker);
    currentZipMarker = null;
  }
}

async function addWarehouse() {
  if (!warehouseZipInput || !warehouseLabelInput) return;
  const zip = (warehouseZipInput.value || "").replace(/\D/g, "").slice(0, 5);
  const label = (warehouseLabelInput.value || "").trim() || `海外仓 ${zip}`;
  warehouseZipInput.value = zip;
  if (zip.length !== 5) {
    flashMessage("请输入 5 位邮编");
    return;
  }
  try {
    const place = await geocodeZip(zip);
    const marker = L.marker([place.lat, place.lon], { icon: warehouseIcon(), title: `${label} (${zip})`, riseOnHover: true }).addTo(map);
    marker.bindPopup(`<strong>${label}</strong><br/>ZIP: ${zip}<br/>位置：${place.display || "未知"}`);
    marker.on("click", () => focusWarehouse(marker));
    warehouseMarkers.push({ id: Date.now(), zip, label, lat: place.lat, lon: place.lon, marker });
    saveWarehouses();
    renderWarehouseList();
    focusWarehouse(marker);
  } catch (e) {
    flashMessage("未找到该邮编的位置");
  }
}

function warehouseIcon() {
  return L.divIcon({ className: "warehouse-marker", html: "", iconSize: [18, 18], iconAnchor: [9, 9] });
}

function renderWarehouseList() {
  if (!warehouseListEl) return;
  warehouseListEl.innerHTML = "";
  warehouseMarkers.forEach((w) => {
    const row = document.createElement("div");
    row.className = "warehouse-item";
    const meta = document.createElement("div");
    meta.className = "meta";
    meta.innerHTML = `<strong>${w.label}</strong><span>ZIP: ${w.zip}</span>`;
    const btns = document.createElement("div");
    const focusBtn = document.createElement("button");
    focusBtn.textContent = "聚焦";
    focusBtn.addEventListener("click", () => focusWarehouse(w.marker));
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "移除";
    removeBtn.style.background = "#ef4444";
    removeBtn.addEventListener("click", () => removeWarehouse(w.id));
    btns.appendChild(focusBtn);
    btns.appendChild(removeBtn);
    row.appendChild(meta);
    row.appendChild(btns);
    warehouseListEl.appendChild(row);
  });
}

function focusWarehouse(marker) {
  if (!marker) return;
  if (currentWarehouseHighlight && currentWarehouseHighlight._icon) currentWarehouseHighlight._icon.classList.remove("active");
  currentWarehouseHighlight = marker;
  if (marker._icon) marker._icon.classList.add("active");
  marker.openPopup();
  map.setView(marker.getLatLng(), Math.max(map.getZoom(), 8));
}

function removeWarehouse(id) {
  const idx = warehouseMarkers.findIndex((w) => w.id === id);
  if (idx === -1) return;
  const [removed] = warehouseMarkers.splice(idx, 1);
  if (removed.marker) map.removeLayer(removed.marker);
  saveWarehouses();
  renderWarehouseList();
}

function saveWarehouses() {
  const plain = warehouseMarkers.map(({ id, zip, label, lat, lon }) => ({ id, zip, label, lat, lon }));
  localStorage.setItem(WAREHOUSE_KEY, JSON.stringify(plain));
}

function loadWarehousesFromStorage() {
  try {
    const raw = localStorage.getItem(WAREHOUSE_KEY);
    if (!raw) return;
    const arr = JSON.parse(raw);
    arr.forEach((w) => {
      const marker = L.marker([w.lat, w.lon], { icon: warehouseIcon(), title: `${w.label} (${w.zip})`, riseOnHover: true }).addTo(map);
      marker.bindPopup(`<strong>${w.label}</strong><br/>ZIP: ${w.zip}`);
      marker.on("click", () => focusWarehouse(marker));
      warehouseMarkers.push({ ...w, marker });
    });
    renderWarehouseList();
  } catch (e) {
    console.warn("仓库数据加载失败", e);
  }
}

async function handleReverseGeocode(marker, zip, stateName) {
  const popup = marker.getPopup();
  if (!popup) return;
  if (marker._revContent) {
    popup.setContent(marker._revContent).update();
    return;
  }
  popup.setContent(`<strong>ZIP: ${zip}</strong><br/>州：${stateName}<br/>正在获取详细位置...`).update();
  try {
    const info = await reverseGeocode(marker.getLatLng());
    const addr = info?.display_name || "未获取到详细地址";
    const content = `<strong>ZIP: ${zip}</strong><br/>州：${stateName}<br/>位置：${addr}`;
    marker._revContent = content;
    popup.setContent(content).update();
  } catch (err) {
    popup.setContent(`<strong>ZIP: ${zip}</strong><br/>州：${stateName}<br/>位置获取失败`).update();
  }
}

async function reverseGeocode(latlng) {
  const key = `${latlng.lat.toFixed(5)},${latlng.lng.toFixed(5)}`;
  if (reverseCache.has(key)) return reverseCache.get(key);
  const url = `https://nominatim.openstreetmap.org/reverse?lat=${latlng.lat}&lon=${latlng.lng}&format=json&zoom=12&addressdetails=1`;
  const resp = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "us-zip-map" } });
  if (!resp.ok) throw new Error(`reverse ${resp.status}`);
  const data = await resp.json();
  reverseCache.set(key, data);
  return data;
}

async function geocodeZip(zip) {
  const url = `https://nominatim.openstreetmap.org/search?format=json&country=USA&postalcode=${zip}&limit=1&addressdetails=1`;
  const resp = await fetch(url, { headers: { Accept: "application/json", "User-Agent": "us-zip-map" } });
  if (!resp.ok) throw new Error("geocode error");
  const arr = await resp.json();
  if (!arr || !arr.length) throw new Error("no result");
  return { lat: parseFloat(arr[0].lat), lon: parseFloat(arr[0].lon), display: arr[0].display_name };
}







