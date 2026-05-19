const STORAGE_KEY = "walkingroute.routes.v1";

const icons = {
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  undo: '<path d="M9 14 4 9l5-5"/><path d="M4 9h10a7 7 0 1 1 0 14h-1"/>',
  redo: '<path d="m15 14 5-5-5-5"/><path d="M20 9H10a7 7 0 1 0 0 14h1"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  google: '<path d="M21 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.1a4.4 4.4 0 0 1-1.9 2.9v2.4h3.1c1.8-1.6 2.7-4 2.7-7.1Z"/><path d="M12 21c2.6 0 4.8-.9 6.3-2.3l-3.1-2.4c-.9.6-2 .9-3.2.9a5.5 5.5 0 0 1-5.2-3.8H3.6v2.5A9.5 9.5 0 0 0 12 21Z"/><path d="M6.8 13.4a5.7 5.7 0 0 1 0-3.6V7.3H3.6a9.5 9.5 0 0 0 0 8.6Z"/><path d="M12 6.1c1.4 0 2.7.5 3.7 1.5l2.8-2.8A9.4 9.4 0 0 0 12 2.5a9.5 9.5 0 0 0-8.4 4.8l3.2 2.5A5.6 5.6 0 0 1 12 6.1Z"/>',
  apple: '<path d="M16 3c-.8.8-1.4 2-1.2 3.2 1.1.1 2.4-.6 3.1-1.5.7-.8 1.2-2 1.1-3-1 .1-2.2.6-3 1.3Z"/><path d="M19.9 12.9c0-2.7 2.2-4 2.3-4.1-1.3-1.9-3.2-2.1-3.9-2.2-1.6-.2-3.2 1-4 1s-2.1-1-3.4-.9c-1.8 0-3.4 1-4.3 2.6-1.8 3.1-.5 7.6 1.3 10.1.9 1.2 1.9 2.6 3.2 2.5 1.3-.1 1.8-.8 3.3-.8s2 .8 3.4.8 2.3-1.2 3.1-2.5c1-1.4 1.4-2.8 1.4-2.9-.1 0-2.4-.9-2.4-3.6Z"/>',
  strava: '<path d="m12 3-6 12h3.8L12 10l2.2 5H18Z"/><path d="m18 15-3 6h2.9l.1-.2.1.2H21Z"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8"/><path d="M7 3v5h8"/>',
  map: '<path d="m3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3Z"/><path d="M9 3v15"/><path d="M15 6v15"/>',
  route: '<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M8.6 17.3 15.4 6.7"/>',
  chart: '<path d="M3 3v18h18"/><path d="m7 15 4-5 4 3 5-7"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8Z"/>',
  settings: '<path d="M12.2 2h-.4l-1 3a7 7 0 0 0-1.7.7L6.2 4.4l-1.8 1.8 1.3 2.9a7 7 0 0 0-.7 1.7l-3 1v2.4l3 1c.2.6.4 1.2.7 1.7l-1.3 2.9 1.8 1.8 2.9-1.3c.5.3 1.1.5 1.7.7l1 3h2.4l1-3c.6-.2 1.2-.4 1.7-.7l2.9 1.3 1.8-1.8-1.3-2.9c.3-.5.5-1.1.7-1.7l3-1v-2.4l-3-1a7 7 0 0 0-.7-1.7l1.3-2.9-1.8-1.8-2.9 1.3a7 7 0 0 0-1.7-.7Z"/><circle cx="12" cy="12" r="3"/>',
  plus: '<path d="M12 5v14"/><path d="M5 12h14"/>',
  navigation: '<path d="m3 11 19-8-8 19-2-8Z"/>',
  target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 2v3"/><path d="M12 19v3"/><path d="M2 12h3"/><path d="M19 12h3"/>',
  trash: '<path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="m19 6-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/>',
  crosshair: '<circle cx="12" cy="12" r="7"/><path d="M12 2v4"/><path d="M12 18v4"/><path d="M2 12h4"/><path d="M18 12h4"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/>'
};

const elements = {
  activeRouteName: document.querySelector("#activeRouteName"),
  addCurrentLocation: document.querySelector("#addCurrentLocation"),
  appleExport: document.querySelector("#appleExport"),
  ascentM: document.querySelector("#ascentM"),
  clearRoute: document.querySelector("#clearRoute"),
  distanceKm: document.querySelector("#distanceKm"),
  downloadJson: document.querySelector("#downloadJson"),
  downloadKml: document.querySelector("#downloadKml"),
  drawToggle: document.querySelector("#drawToggle"),
  durationText: document.querySelector("#durationText"),
  elevationChart: document.querySelector("#elevationChart"),
  elevationRange: document.querySelector("#elevationRange"),
  fitRoute: document.querySelector("#fitRoute"),
  googleExport: document.querySelector("#googleExport"),
  routeFilter: document.querySelector("#routeFilter"),
  routeList: document.querySelector("#routeList"),
  routeNameInput: document.querySelector("#routeNameInput"),
  saveRoute: document.querySelector("#saveRoute"),
  sortRoutes: document.querySelector("#sortRoutes"),
  stravaExport: document.querySelector("#stravaExport"),
  toast: document.querySelector("#toast"),
  locateUser: document.querySelector("#locateUser"),
  newRoute: document.querySelector("#newRoute"),
  pointsList: document.querySelector("#pointsList"),
  pointCount: document.querySelector("#pointCount"),
  pointSummary: document.querySelector("#pointSummary"),
  redoPoint: document.querySelector("#redoPoint"),
  totalAscent: document.querySelector("#totalAscent"),
  totalDescent: document.querySelector("#totalDescent"),
  totalDistance: document.querySelector("#totalDistance"),
  totalRoutes: document.querySelector("#totalRoutes"),
  undoPoint: document.querySelector("#undoPoint")
};

const state = {
  activeId: null,
  drawMode: true,
  map: null,
  markers: [],
  polyline: null,
  redoStack: [],
  route: {
    id: crypto.randomUUID(),
    name: "Belgrad Ormani Turu",
    updatedAt: new Date().toISOString(),
    points: [
      { lat: 41.18184, lng: 28.98961, elevation: 135 },
      { lat: 41.18635, lng: 28.99682, elevation: 166 },
      { lat: 41.19018, lng: 29.00605, elevation: 148 },
      { lat: 41.18462, lng: 29.01376, elevation: 173 },
      { lat: 41.17718, lng: 29.00733, elevation: 126 },
      { lat: 41.17488, lng: 28.99621, elevation: 119 }
    ]
  },
  routes: []
};

function boot() {
  renderIcons();
  state.routes = normalizeRoutes(readRoutes());
  if (!state.routes.length) {
    const starter = cloneRoute(state.route);
    starter.stats = calculateStats(starter.points);
    state.routes = [starter];
    writeRoutes();
  } else {
    state.route = cloneRoute(state.routes[0]);
  }
  state.route = normalizeRoute(state.route) || cloneRoute(state.routes[0]);
  state.routes = upsertCleanRoute(state.routes, state.route);
  writeRoutes();
  state.activeId = state.route.id;
  elements.routeNameInput.value = state.route.name;
  initMap();
  bindEvents();
  renderAll();
}

function renderIcons() {
  document.querySelectorAll("[data-icon]").forEach((slot) => {
    const name = slot.getAttribute("data-icon");
    slot.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ""}</svg>`;
  });
}

function initMap() {
  state.map = L.map("map", {
    zoomControl: false,
    preferCanvas: true
  }).setView([41.18184, 29.00161], 14);

  L.control.zoom({ position: "bottomleft" }).addTo(state.map);

  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
  }).addTo(state.map);

  state.polyline = L.polyline([], {
    color: "#ef6b54",
    weight: 5,
    opacity: 0.95,
    lineCap: "round",
    lineJoin: "round"
  }).addTo(state.map);

  state.map.on("click", (event) => {
    if (!state.drawMode) return;
    addPoint(event.latlng.lat, event.latlng.lng);
  });
}

function bindEvents() {
  elements.drawToggle.addEventListener("click", () => {
    state.drawMode = !state.drawMode;
    elements.drawToggle.setAttribute("aria-pressed", String(state.drawMode));
    toast(state.drawMode ? "Rota cizimi acildi." : "Rota cizimi duraklatildi.");
  });

  elements.routeNameInput.addEventListener("input", () => {
    state.route.name = elements.routeNameInput.value.trim() || "Adsiz Rota";
    state.route.updatedAt = new Date().toISOString();
    renderInspector();
  });

  elements.undoPoint.addEventListener("click", () => {
    const point = state.route.points.pop();
    if (!point) return toast("Geri alinacak nokta yok.");
    state.redoStack.push(point);
    touchRoute();
    renderAll();
  });

  elements.redoPoint.addEventListener("click", () => {
    const point = state.redoStack.pop();
    if (!point) return toast("Yeniden eklenecek nokta yok.");
    state.route.points.push(point);
    touchRoute();
    renderAll();
  });

  elements.clearRoute.addEventListener("click", () => {
    state.route.points = [];
    state.redoStack = [];
    touchRoute();
    renderAll();
    toast("Aktif rota temizlendi.");
  });

  elements.newRoute.addEventListener("click", () => {
    state.route = {
      id: crypto.randomUUID(),
      name: "Yeni Yuruyus Rotasi",
      updatedAt: new Date().toISOString(),
      points: []
    };
    state.activeId = state.route.id;
    state.redoStack = [];
    elements.routeNameInput.value = state.route.name;
    renderAll();
    toast("Yeni rota acildi.");
  });

  elements.saveRoute.addEventListener("click", saveActiveRoute);
  elements.routeFilter.addEventListener("change", renderRouteList);
  elements.sortRoutes.addEventListener("click", () => {
    state.routes.sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
    renderRouteList();
  });

  elements.fitRoute.addEventListener("click", fitRoute);
  elements.locateUser.addEventListener("click", locateUser);
  elements.addCurrentLocation.addEventListener("click", addCurrentLocation);
  elements.googleExport.addEventListener("click", openGoogleMaps);
  elements.appleExport.addEventListener("click", openAppleMaps);
  elements.stravaExport.addEventListener("click", downloadGpx);
  elements.downloadJson.addEventListener("click", downloadGeoJson);
  elements.downloadKml.addEventListener("click", downloadKml);
}

function readRoutes() {
  try {
    const value = localStorage.getItem(STORAGE_KEY);
    return value ? JSON.parse(value) : [];
  } catch {
    return [];
  }
}

function writeRoutes() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state.routes));
}

function normalizeRoutes(routes) {
  return Array.isArray(routes)
    ? routes.map(normalizeRoute).filter(Boolean)
    : [];
}

function normalizeRoute(route) {
  if (!route || !Array.isArray(route.points)) return null;
  const points = route.points
    .filter((point) => Number.isFinite(Number(point.lat)) && Number.isFinite(Number(point.lng)))
    .map((point) => {
      const lat = Number(point.lat);
      const lng = Number(point.lng);
      const elevation = Number.isFinite(Number(point.elevation))
        ? Number(point.elevation)
        : estimateElevation(lat, lng);
      return { lat, lng, elevation };
    });

  return {
    id: route.id || crypto.randomUUID(),
    name: route.name || "Adsiz Rota",
    updatedAt: Number.isNaN(new Date(route.updatedAt).getTime()) ? new Date().toISOString() : route.updatedAt,
    points,
    stats: calculateStats(points)
  };
}

function upsertCleanRoute(routes, route) {
  const clean = normalizeRoute(route);
  if (!clean) return routes;
  const index = routes.findIndex((item) => item.id === clean.id);
  if (index >= 0) {
    const next = [...routes];
    next[index] = clean;
    return next;
  }
  return [clean, ...routes];
}

function cloneRoute(route) {
  return JSON.parse(JSON.stringify(route));
}

function addPoint(lat, lng, elevation = estimateElevation(lat, lng)) {
  state.route.points.push({ lat, lng, elevation });
  state.redoStack = [];
  touchRoute();
  renderAll();
}

function touchRoute() {
  state.route.updatedAt = new Date().toISOString();
}

function saveActiveRoute() {
  const stats = calculateStats(state.route.points);
  const saved = {
    ...normalizeRoute(state.route),
    name: elements.routeNameInput.value.trim() || state.route.name || "Adsiz Rota",
    stats
  };
  const existingIndex = state.routes.findIndex((route) => route.id === saved.id);
  if (existingIndex >= 0) {
    state.routes.splice(existingIndex, 1, saved);
  } else {
    state.routes.unshift(saved);
  }
  state.route = cloneRoute(saved);
  state.activeId = saved.id;
  writeRoutes();
  renderAll();
  toast("Rota yerel olarak kaydedildi.");
}

function renderAll() {
  safely("Harita", renderMapRoute);
  safely("Analiz", renderInspector);
  safely("Kayitlar", renderRouteList);
  safely("Toplamlar", renderTotals);
}

function renderMapRoute() {
  const latLngs = state.route.points.map((point) => [point.lat, point.lng]);
  state.polyline.setLatLngs(latLngs);

  state.markers.forEach((marker) => marker.remove());
  state.markers = state.route.points.map((point, index) => {
    const marker = L.marker([point.lat, point.lng], {
      draggable: true,
      icon: L.divIcon({
        className: "",
        html: `<div class="waypoint-marker">${index + 1}</div>`,
        iconSize: [28, 28],
        iconAnchor: [14, 14]
      })
    });
    marker.on("dragend", (event) => {
      const latLng = event.target.getLatLng();
      state.route.points[index] = {
        lat: latLng.lat,
        lng: latLng.lng,
        elevation: estimateElevation(latLng.lat, latLng.lng)
      };
      touchRoute();
      renderAll();
    });
    marker.addTo(state.map);
    return marker;
  });

  if (latLngs.length > 1 && !state.hasInitialFit) {
    fitRoute();
    state.hasInitialFit = true;
  }
}

function renderInspector() {
  const stats = calculateStats(state.route.points);
  setText("#activeRouteName", state.route.name || "Adsiz Rota");
  setText("#pointCount", `${state.route.points.length} nokta`);
  setText("#distanceKm", `${stats.distanceKm.toFixed(2)} km`);
  setText("#ascentM", `${Math.round(stats.ascentM)} m`);
  setText("#descentM", `${Math.round(stats.descentM)} m`);
  setText("#durationText", formatDuration(stats.minutes));
  setText("#elevationRange", `Min ${Math.round(stats.minElevation)} m · Maks ${Math.round(stats.maxElevation)} m`);
  setText("#pointSummary", state.route.points.length
    ? `${state.route.points.length} nokta, ${stats.distanceKm.toFixed(2)} km`
    : "Baslamak icin haritaya tikla");

  setHTML("#pointsList", state.route.points
    .map(
      (point, index) => `
        <li>
          <b>${index + 1}</b>
          <span>${point.lat.toFixed(5)}, ${point.lng.toFixed(5)} · ${Math.round(point.elevation)} m</span>
        </li>
      `
    )
    .join(""));

  drawElevationChart(stats.profile);
}

function renderRouteList() {
  const filter = elements.routeFilter.value;
  const visibleRoutes = state.routes.filter((route) => {
    const stats = route.stats || calculateStats(route.points);
    if (filter === "short") return stats.distanceKm < 10;
    if (filter === "climb") return stats.ascentM > stats.descentM;
    return true;
  });

  elements.routeList.innerHTML = visibleRoutes.length
    ? visibleRoutes
        .map((route) => {
          const stats = route.stats || calculateStats(route.points);
          return `
          <div class="route-item ${route.id === state.activeId ? "active" : ""}">
            <button type="button" data-load-route="${route.id}">
              <strong>${escapeHtml(route.name)}</strong>
              <span>${stats.distanceKm.toFixed(2)} km · ${Math.round(stats.ascentM)} m yokus · ${formatShortDate(route.updatedAt)}</span>
            </button>
            <button class="route-delete" type="button" data-delete-route="${route.id}" aria-label="${escapeHtml(route.name)} sil">
              <span class="icon">${svgFor("trash")}</span>
            </button>
          </div>`;
        })
        .join("")
    : `<div class="route-item"><strong>Kayit yok</strong><span>Ilk rotani kaydettiginde burada gorunur.</span></div>`;

  elements.routeList.querySelectorAll("[data-load-route]").forEach((button) => {
    button.addEventListener("click", () => loadRoute(button.dataset.loadRoute));
  });
  elements.routeList.querySelectorAll("[data-delete-route]").forEach((button) => {
    button.addEventListener("click", () => deleteRoute(button.dataset.deleteRoute));
  });
}

function renderTotals() {
  const totals = state.routes.reduce(
    (sum, route) => {
      const stats = route.stats || calculateStats(route.points);
      sum.distanceKm += stats.distanceKm;
      sum.ascentM += stats.ascentM;
      sum.descentM += stats.descentM;
      return sum;
    },
    { distanceKm: 0, ascentM: 0, descentM: 0 }
  );
  setText("#totalRoutes", String(state.routes.length));
  setText("#totalDistance", `${totals.distanceKm.toFixed(1)} km`);
  setText("#totalAscent", `${Math.round(totals.ascentM)} m`);
  setText("#totalDescent", `${Math.round(totals.descentM)} m`);
}

function calculateStats(points) {
  let distanceKm = 0;
  let ascentM = 0;
  let descentM = 0;
  let minElevation = points[0]?.elevation || 0;
  let maxElevation = points[0]?.elevation || 0;
  const profile = [];

  points.forEach((point, index) => {
    minElevation = Math.min(minElevation, point.elevation || 0);
    maxElevation = Math.max(maxElevation, point.elevation || 0);
    if (index > 0) {
      const previous = points[index - 1];
      distanceKm += haversine(previous, point);
      const delta = (point.elevation || 0) - (previous.elevation || 0);
      if (delta > 0) ascentM += delta;
      if (delta < 0) descentM += Math.abs(delta);
    }
    profile.push({ distanceKm, elevation: point.elevation || 0 });
  });

  const minutes = distanceKm > 0 ? distanceKm * 12 + ascentM / 10 : 0;
  return {
    ascentM,
    descentM,
    distanceKm,
    maxElevation,
    minElevation,
    minutes,
    profile
  };
}

function haversine(a, b) {
  const radiusKm = 6371;
  const dLat = toRadians(b.lat - a.lat);
  const dLng = toRadians(b.lng - a.lng);
  const lat1 = toRadians(a.lat);
  const lat2 = toRadians(b.lat);
  const value =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) ** 2;
  return 2 * radiusKm * Math.atan2(Math.sqrt(value), Math.sqrt(1 - value));
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180;
}

function estimateElevation(lat, lng) {
  const ridge = Math.sin(lat * 9.3) * 38 + Math.cos(lng * 8.1) * 31;
  const valley = Math.sin((lat + lng) * 23) * 18;
  return Math.max(4, Math.round(120 + ridge + valley));
}

function drawElevationChart(profile) {
  const canvas = elements.elevationChart;
  const ctx = canvas.getContext("2d");
  const width = canvas.width;
  const height = canvas.height;
  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = "#f6fbf8";
  ctx.fillRect(0, 0, width, height);

  if (profile.length < 2) {
    ctx.fillStyle = "#65736c";
    ctx.font = "700 24px Inter, sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("Rota profili icin en az 2 nokta", width / 2, height / 2);
    return;
  }

  const padding = 22;
  const elevations = profile.map((item) => item.elevation);
  const min = Math.min(...elevations);
  const max = Math.max(...elevations);
  const span = Math.max(1, max - min);
  const totalDistance = Math.max(profile.at(-1).distanceKm, 0.001);
  const coords = profile.map((item) => ({
    x: padding + (item.distanceKm / totalDistance) * (width - padding * 2),
    y: height - padding - ((item.elevation - min) / span) * (height - padding * 2)
  }));

  const gradient = ctx.createLinearGradient(0, padding, 0, height - padding);
  gradient.addColorStop(0, "rgba(11, 107, 81, 0.25)");
  gradient.addColorStop(1, "rgba(239, 107, 84, 0.04)");

  ctx.beginPath();
  ctx.moveTo(coords[0].x, height - padding);
  coords.forEach((coord) => ctx.lineTo(coord.x, coord.y));
  ctx.lineTo(coords.at(-1).x, height - padding);
  ctx.closePath();
  ctx.fillStyle = gradient;
  ctx.fill();

  ctx.beginPath();
  coords.forEach((coord, index) => {
    if (index === 0) ctx.moveTo(coord.x, coord.y);
    else ctx.lineTo(coord.x, coord.y);
  });
  ctx.strokeStyle = "#0b6b51";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.stroke();

  ctx.fillStyle = "#ef6b54";
  coords.forEach((coord) => {
    ctx.beginPath();
    ctx.arc(coord.x, coord.y, 5, 0, Math.PI * 2);
    ctx.fill();
  });
}

function loadRoute(id) {
  const route = state.routes.find((item) => item.id === id);
  if (!route) return;
  state.route = cloneRoute(route);
  state.activeId = id;
  state.redoStack = [];
  elements.routeNameInput.value = state.route.name;
  renderAll();
  fitRoute();
  toast("Rota yuklendi.");
}

function deleteRoute(id) {
  state.routes = state.routes.filter((route) => route.id !== id);
  if (state.activeId === id) {
    const next = state.routes[0];
    state.route = next
      ? cloneRoute(next)
      : { id: crypto.randomUUID(), name: "Yeni Yuruyus Rotasi", updatedAt: new Date().toISOString(), points: [] };
    state.activeId = state.route.id;
    elements.routeNameInput.value = state.route.name;
  }
  writeRoutes();
  renderAll();
  toast("Rota silindi.");
}

function fitRoute() {
  if (!state.route.points.length) return toast("Ortalanacak rota yok.");
  const bounds = L.latLngBounds(state.route.points.map((point) => [point.lat, point.lng]));
  state.map.fitBounds(bounds.pad(0.22), { animate: true, maxZoom: 16 });
}

function locateUser() {
  if (!navigator.geolocation) return toast("Tarayici konum destegi sunmuyor.");
  navigator.geolocation.getCurrentPosition(
    (position) => {
      state.map.setView([position.coords.latitude, position.coords.longitude], 15);
      toast("Konum bulundu.");
    },
    () => toast("Konum izni alinamadi.")
  );
}

function addCurrentLocation() {
  if (!navigator.geolocation) return toast("Tarayici konum destegi sunmuyor.");
  navigator.geolocation.getCurrentPosition(
    (position) => addPoint(position.coords.latitude, position.coords.longitude),
    () => toast("Konum izni alinamadi.")
  );
}

function openGoogleMaps() {
  if (!requireRoute()) return;
  const points = state.route.points;
  const origin = pointParam(points[0]);
  const destination = pointParam(points.at(-1));
  const waypoints = points.slice(1, -1).map(pointParam).join("|");
  const url = new URL("https://www.google.com/maps/dir/");
  url.searchParams.set("api", "1");
  url.searchParams.set("travelmode", "walking");
  url.searchParams.set("origin", origin);
  url.searchParams.set("destination", destination);
  if (waypoints) url.searchParams.set("waypoints", waypoints);
  window.open(url.toString(), "_blank", "noopener,noreferrer");
}

function openAppleMaps() {
  if (!requireRoute()) return;
  const points = state.route.points;
  const start = pointParam(points[0]);
  const end = pointParam(points.at(-1));
  const url = new URL("https://maps.apple.com/");
  url.searchParams.set("saddr", start);
  url.searchParams.set("daddr", end);
  url.searchParams.set("dirflg", "w");
  window.open(url.toString(), "_blank", "noopener,noreferrer");
  toast("Apple Maps ara duraklari URL ile sinirli destekler; tam rota icin KML/GPX kullan.");
}

function downloadGpx() {
  if (!requireRoute()) return;
  downloadFile(`${slugify(state.route.name)}.gpx`, buildGpx(), "application/gpx+xml");
  toast("Strava icin GPX indirildi.");
}

function downloadKml() {
  if (!requireRoute()) return;
  downloadFile(`${slugify(state.route.name)}.kml`, buildKml(), "application/vnd.google-earth.kml+xml");
}

function downloadGeoJson() {
  if (!requireRoute()) return;
  const geojson = {
    type: "FeatureCollection",
    features: [
      {
        type: "Feature",
        properties: {
          name: state.route.name,
          ...calculateStats(state.route.points)
        },
        geometry: {
          type: "LineString",
          coordinates: state.route.points.map((point) => [point.lng, point.lat, point.elevation])
        }
      }
    ]
  };
  downloadFile(`${slugify(state.route.name)}.geojson`, JSON.stringify(geojson, null, 2), "application/geo+json");
}

function requireRoute() {
  if (state.route.points.length < 2) {
    toast("Disa aktarma icin en az 2 rota noktasi gerekli.");
    return false;
  }
  return true;
}

function buildGpx() {
  const name = escapeXml(state.route.name);
  const points = state.route.points
    .map((point) => `      <trkpt lat="${point.lat.toFixed(7)}" lon="${point.lng.toFixed(7)}"><ele>${Math.round(point.elevation)}</ele></trkpt>`)
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="Yuruyus Rotasi" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata><name>${name}</name></metadata>
  <trk>
    <name>${name}</name>
    <type>walking</type>
    <trkseg>
${points}
    </trkseg>
  </trk>
</gpx>`;
}

function buildKml() {
  const name = escapeXml(state.route.name);
  const coordinates = state.route.points.map((point) => `${point.lng.toFixed(7)},${point.lat.toFixed(7)},${Math.round(point.elevation)}`).join(" ");
  return `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>${name}</name>
    <Placemark>
      <name>${name}</name>
      <LineString>
        <tessellate>1</tessellate>
        <coordinates>${coordinates}</coordinates>
      </LineString>
    </Placemark>
  </Document>
</kml>`;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function pointParam(point) {
  return `${point.lat.toFixed(6)},${point.lng.toFixed(6)}`;
}

function formatDuration(minutes) {
  const rounded = Math.max(0, Math.round(minutes));
  if (rounded < 60) return `${rounded} dk`;
  const hours = Math.floor(rounded / 60);
  const mins = rounded % 60;
  return `${hours} sa ${mins} dk`;
}

function formatShortDate(value) {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit"
  }).format(new Date(value));
}

function slugify(value) {
  return value
    .toLocaleLowerCase("tr-TR")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/ı/g, "i")
    .replace(/ğ/g, "g")
    .replace(/ü/g, "u")
    .replace(/ş/g, "s")
    .replace(/ö/g, "o")
    .replace(/ç/g, "c")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "rota";
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (char) => {
    const map = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
    return map[char];
  });
}

function escapeXml(value) {
  return escapeHtml(value);
}

function setText(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.textContent = value;
}

function setHTML(selector, value) {
  const node = document.querySelector(selector);
  if (node) node.innerHTML = value;
}

function safely(label, callback) {
  try {
    callback();
  } catch (error) {
    console.error(`${label} guncellenemedi`, error);
    toast(`${label} guncellenemedi: ${error.message}`);
  }
}

function svgFor(name) {
  return `<svg viewBox="0 0 24 24" aria-hidden="true">${icons[name] || ""}</svg>`;
}

let toastTimer;
function toast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => elements.toast.classList.remove("show"), 2400);
}

boot();
