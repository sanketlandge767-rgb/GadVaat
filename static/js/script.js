
// =====================================
// GADVAAТ - LANGUAGE SYSTEM
// English, Marathi, Hindi
// =====================================

const languageSwitcher = document.getElementById("languageSwitcher");

function changeLanguage(language) {
    document.documentElement.lang = language;

    document.querySelectorAll("[data-en]").forEach(element => {
        const translation = element.getAttribute(`data-${language}`);

        if (translation !== null) {
            element.textContent = translation;
        }
    });

    document.querySelectorAll("[data-en-placeholder]").forEach(element => {
        const placeholder = element.getAttribute(`data-${language}-placeholder`);

        if (placeholder !== null) {
            element.placeholder = placeholder;
        }
    });

    localStorage.setItem("gadvaat-language", language);
}

const savedLanguage = localStorage.getItem("gadvaat-language") || "en";

if (languageSwitcher) {
    languageSwitcher.value = savedLanguage;

    languageSwitcher.addEventListener("change", function () {
        changeLanguage(this.value);
    });
}

changeLanguage(savedLanguage);


// =====================================
// GADVAAТ - DARK / LIGHT MODE
// =====================================

const themeSwitcher = document.getElementById("themeSwitcher");

function changeTheme(theme) {
    document.body.classList.toggle("dark-mode", theme === "dark");

    if (themeSwitcher) {
        themeSwitcher.textContent =
            theme === "dark" ? "☀️ Light" : "🌙 Dark";
    }

    localStorage.setItem("gadvaat-theme", theme);
}

const savedTheme = localStorage.getItem("gadvaat-theme") || "light";

changeTheme(savedTheme);

if (themeSwitcher) {
    themeSwitcher.addEventListener("click", function () {
        const currentTheme = document.body.classList.contains("dark-mode")
            ? "dark"
            : "light";

        changeTheme(currentTheme === "dark" ? "light" : "dark");
    });
}


// =====================================
// GPX ROUTE + INFORMATION + ELEVATION
// =====================================

(function () {

    const gpxUpload = document.getElementById("gpxUpload");
    const gpxStatus = document.getElementById("gpxStatus");

    if (!gpxUpload || !gpxStatus) return;

    const map = window.fortMapInstance;
    let gpxLayer = null;

    if (map && typeof L !== "undefined") {
        gpxLayer = L.layerGroup().addTo(map);
    }

    // Distance between two GPS coordinates in kilometres
    function distanceBetween(a, b) {
        const R = 6371;
        const toRad = value => value * Math.PI / 180;

        const dLat = toRad(b.lat - a.lat);
        const dLon = toRad(b.lon - a.lon);

        const x =
            Math.sin(dLat / 2) ** 2 +
            Math.cos(toRad(a.lat)) *
            Math.cos(toRad(b.lat)) *
            Math.sin(dLon / 2) ** 2;

        return 2 * R * Math.atan2(
            Math.sqrt(x),
            Math.sqrt(1 - x)
        );
    }

    // Create elevation graph using SVG
    function createElevationGraph(points) {
        const width = 800;
        const height = 280;
        const padding = 55;

        const elevations = points.map(point => point.ele);
        const distances = points.map(point => point.distance);

        const minElevation = Math.min(...elevations);
        const maxElevation = Math.max(...elevations);
        const maxDistance = Math.max(distances[distances.length - 1], 0.01);

        const elevationRange = Math.max(maxElevation - minElevation, 1);

        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;

        const coordinates = points.map(point => {
            const x = padding + (point.distance / maxDistance) * chartWidth;

            const y = height - padding -
                ((point.ele - minElevation) / elevationRange) * chartHeight;

            return `${x},${y}`;
        });

        const polylinePoints = coordinates.join(" ");

        const areaPoints =
            `${padding},${height - padding} ` +
            polylinePoints +
            ` ${width - padding},${height - padding}`;

        return `
            <div style="margin-top:25px;">
                <h3 style="margin-bottom:10px;color:#247344;">
                    Elevation Profile
                </h3>

                <p style="margin-bottom:12px;">
                    Height changes along your uploaded trekking route.
                </p>

                <div style="width:100%;overflow-x:auto;">
                    <svg
                        viewBox="0 0 ${width} ${height}"
                        role="img"
                        aria-label="Trekking route elevation profile"
                        style="width:100%;min-width:320px;height:auto;"
                    >

                        <line
                            x1="${padding}"
                            y1="${padding}"
                            x2="${padding}"
                            y2="${height - padding}"
                            stroke="currentColor"
                            opacity="0.5"
                        />

                        <line
                            x1="${padding}"
                            y1="${height - padding}"
                            x2="${width - padding}"
                            y2="${height - padding}"
                            stroke="currentColor"
                            opacity="0.5"
                        />

                        <polygon
                            points="${areaPoints}"
                            fill="#3d9459"
                            opacity="0.18"
                        />

                        <polyline
                            points="${polylinePoints}"
                            fill="none"
                            stroke="#e67e22"
                            stroke-width="4"
                            stroke-linejoin="round"
                            stroke-linecap="round"
                        />

                        <text
                            x="${padding}"
                            y="25"
                            fill="currentColor"
                            font-size="15"
                        >
                            ${maxElevation.toFixed(1)} m
                        </text>

                        <text
                            x="${padding}"
                            y="${height - 12}"
                            fill="currentColor"
                            font-size="15"
                        >
                            0 km
                        </text>

                        <text
                            x="${width - padding}"
                            y="${height - 12}"
                            fill="currentColor"
                            font-size="15"
                            text-anchor="end"
                        >
                            ${maxDistance.toFixed(2)} km
                        </text>

                        <text
                            x="${width - padding}"
                            y="25"
                            fill="currentColor"
                            font-size="15"
                            text-anchor="end"
                        >
                            ${minElevation.toFixed(1)} m min
                        </text>

                    </svg>
                </div>

                <p>
                    <strong>Minimum Elevation:</strong>
                    ${minElevation.toFixed(1)} metres
                </p>

                <p>
                    <strong>Maximum Elevation:</strong>
                    ${maxElevation.toFixed(1)} metres
                </p>
            </div>
        `;
    }

    // GPX file upload
    gpxUpload.addEventListener("change", function (event) {

        const file = event.target.files[0];

        if (!file) return;

        if (!file.name.toLowerCase().endsWith(".gpx")) {
            gpxStatus.textContent = "Please select a GPX file.";
            gpxStatus.style.color = "red";
            return;
        }

        const reader = new FileReader();

        reader.onload = function (e) {

            try {

                const parser = new DOMParser();

                const xml = parser.parseFromString(
                    e.target.result,
                    "application/xml"
                );

                if (xml.querySelector("parsererror")) {
                    throw new Error("Invalid GPX file.");
                }

                // Read track points first, otherwise route points
                let rawPoints = Array.from(xml.getElementsByTagName("*"))
                    .filter(element => element.localName === "trkpt");

                if (rawPoints.length === 0) {
                    rawPoints = Array.from(xml.getElementsByTagName("*"))
                        .filter(element => element.localName === "rtept");
                }

                if (rawPoints.length < 2) {
                    throw new Error("At least 2 GPS points are required.");
                }

                const points = rawPoints.map(point => {

                    const elevationElement =
                        Array.from(point.getElementsByTagName("*"))
                            .find(element => element.localName === "ele");

                    const elevation = elevationElement
                        ? parseFloat(elevationElement.textContent)
                        : null;

                    return {
                        lat: parseFloat(point.getAttribute("lat")),
                        lon: parseFloat(point.getAttribute("lon")),
                        ele: Number.isFinite(elevation) ? elevation : null,
                        distance: 0
                    };
                });

                // Validate GPS coordinates
                const invalidCoordinates = points.some(point =>
                    !Number.isFinite(point.lat) ||
                    !Number.isFinite(point.lon) ||
                    Math.abs(point.lat) > 90 ||
                    Math.abs(point.lon) > 180
                );

                if (invalidCoordinates) {
                    throw new Error("Invalid GPS coordinates found.");
                }

                // Calculate distance and elevation gain
                let totalDistance = 0;
                let elevationGain = 0;

                for (let i = 1; i < points.length; i++) {

                    const segmentDistance = distanceBetween(
                        points[i - 1],
                        points[i]
                    );

                    totalDistance += segmentDistance;
                    points[i].distance = totalDistance;

                    if (
                        points[i - 1].ele !== null &&
                        points[i].ele !== null
                    ) {
                        const difference =
                            points[i].ele - points[i - 1].ele;

                        if (difference > 0) {
                            elevationGain += difference;
                        }
                    }
                }

                const start = points[0];
                const end = points[points.length - 1];

                // Draw route on map
                if (map && gpxLayer) {

                    gpxLayer.clearLayers();

                    const coordinates = points.map(point => [
                        point.lat,
                        point.lon
                    ]);

                    const trail = L.polyline(coordinates, {
                        color: "#e67e22",
                        weight: 5,
                        opacity: 0.9
                    }).addTo(gpxLayer);

                    L.marker(coordinates[0])
                        .addTo(gpxLayer)
                        .bindPopup("Trekking Starting Point");

                    L.marker(coordinates[coordinates.length - 1])
                        .addTo(gpxLayer)
                        .bindPopup("Trekking Ending Point");

                    map.fitBounds(trail.getBounds(), {
                        padding: [30, 30]
                    });
                }

                // Create or reuse information container
                let details = document.getElementById("gpxRouteDetails");

                if (!details) {
                    details = document.createElement("div");
                    details.id = "gpxRouteDetails";

                    gpxUpload.parentElement.appendChild(details);
                }

                const hasElevation = points.every(
                    point => point.ele !== null
                );

                const elevationHTML = hasElevation
                    ? `
                        <p><strong>Elevation Gain:</strong>
                            ${elevationGain.toFixed(1)} metres</p>

                        ${createElevationGraph(points)}
                    `
                    : `
                        <p><strong>Elevation Gain:</strong>
                            Not available in this GPX file</p>

                        <p style="margin-top:15px;color:#b7791f;">
                            Elevation profile cannot be displayed because
                            this GPX file does not contain elevation data.
                        </p>
                    `;

                details.style.cssText = `
                    background: ${document.body.classList.contains("dark-mode")
                        ? "#24332a"
                        : "#ffffff"};
                    color: ${document.body.classList.contains("dark-mode")
                        ? "#ffffff"
                        : "#263238"};
                    padding: 20px;
                    margin-top: 18px;
                    border-radius: 12px;
                    line-height: 2;
                    overflow-wrap: anywhere;
                `;

                details.innerHTML = `
                    <h3 style="color:#3d9459;margin-bottom:12px;">
                        GPX Route Information
                    </h3>

                    <p><strong>Total Distance:</strong>
                        ${totalDistance.toFixed(2)} km</p>

                    <p><strong>Starting Coordinates:</strong>
                        ${start.lat.toFixed(6)}, ${start.lon.toFixed(6)}</p>

                    <p><strong>Ending Coordinates:</strong>
                        ${end.lat.toFixed(6)}, ${end.lon.toFixed(6)}</p>

                    <p><strong>Total GPS Points:</strong>
                        ${points.length}</p>

                    ${elevationHTML}

                    <p style="margin-top:15px;font-size:13px;opacity:0.8;">
                        Elevation values are taken from the uploaded GPX file.
                        They are not independently verified.
                    </p>
                `;

                gpxStatus.textContent =
                    "GPX trail and route information loaded successfully!";

                gpxStatus.style.color = "green";

            } catch (error) {

                gpxStatus.textContent =
                    "Unable to load GPX: " + error.message;

                gpxStatus.style.color = "red";

            }
        };

        reader.onerror = function () {
            gpxStatus.textContent = "Unable to read this file.";
            gpxStatus.style.color = "red";
        };

        reader.readAsText(file);

    });

})();
