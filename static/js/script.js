
// =====================================
// GADVAAT - LANGUAGE SYSTEM
// English, Marathi, Hindi
// =====================================

const languageSwitcher = document.getElementById("languageSwitcher");

function changeLanguage(language) {

    // Set website language
    document.documentElement.lang = language;

    // Translate all text
    document.querySelectorAll("[data-en]").forEach(element => {

        const translation = element.getAttribute(`data-${language}`);

        if (translation !== null) {
            element.textContent = translation;
        }

    });

    // Translate placeholders
    document.querySelectorAll("[data-en-placeholder]").forEach(element => {

        const placeholder = element.getAttribute(`data-${language}-placeholder`);

        if (placeholder !== null) {
            element.placeholder = placeholder;
        }

    });

    // Save selected language
    localStorage.setItem("gadvaat-language", language);

}


// Load saved language
const savedLanguage =
    localStorage.getItem("gadvaat-language") || "en";

if (languageSwitcher) {

    languageSwitcher.value = savedLanguage;

    languageSwitcher.addEventListener("change", function () {
        changeLanguage(this.value);
    });

}

changeLanguage(savedLanguage);


// =====================================
// GADVAAT - DARK / LIGHT MODE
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


// Load saved theme
const savedTheme =
    localStorage.getItem("gadvaat-theme") || "light";

changeTheme(savedTheme);


// Theme button
if (themeSwitcher) {

    themeSwitcher.addEventListener("click", function () {

        const currentTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        changeTheme(currentTheme === "dark" ? "light" : "dark");

    });

}


// =====================================
// GPX TREKKING TRAIL UPLOAD
// =====================================

document.addEventListener("DOMContentLoaded", function () {

    const mapElement = document.getElementById("fortMap");

    // Run only on fort details page
    if (!mapElement || typeof L === "undefined") return;

    const gpxUpload = document.getElementById("gpxUpload");
    const gpxStatus = document.getElementById("gpxStatus");

    if (!gpxUpload || !gpxStatus) return;

    // Get the existing Leaflet map
    // The map must be initialized in fort.html first.
    const map = window.fortMapInstance;

    if (!map) {
        console.warn("Fort map instance not found.");
        return;
    }

    const gpxLayer = L.layerGroup().addTo(map);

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

                let points = Array.from(
                    xml.querySelectorAll("trkpt")
                );

                if (points.length === 0) {
                    points = Array.from(
                        xml.querySelectorAll("rtept")
                    );
                }

                if (points.length < 2) {
                    throw new Error("No valid trail points found.");
                }

                const coordinates = points.map(point => [
                    Number(point.getAttribute("lat")),
                    Number(point.getAttribute("lon"))
                ]);

                const invalidCoordinates = coordinates.some(point =>
                    !Number.isFinite(point[0]) ||
                    !Number.isFinite(point[1]) ||
                    Math.abs(point[0]) > 90 ||
                    Math.abs(point[1]) > 180
                );

                if (invalidCoordinates) {
                    throw new Error("Invalid GPS coordinates.");
                }

                // Remove previous GPX trail
                gpxLayer.clearLayers();

                // Draw recorded trekking trail
                const trail = L.polyline(coordinates, {
                    color: "#e67e22",
                    weight: 5,
                    opacity: 0.9
                }).addTo(gpxLayer);

                // Starting point
                L.marker(coordinates[0])
                    .addTo(gpxLayer)
                    .bindPopup("Trekking Starting Point");

                // Ending point
                L.marker(coordinates[coordinates.length - 1])
                    .addTo(gpxLayer)
                    .bindPopup("Trekking Ending Point");

                // Zoom to trail
                map.fitBounds(trail.getBounds(), {
                    padding: [30, 30]
                });

                gpxStatus.textContent =
                    "GPX trail loaded successfully!";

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

});


// ==========================================
// GADVAAТ - GPX ROUTE INFORMATION CALCULATOR
// ==========================================

(function () {
    const gpxInput = document.getElementById("gpxUpload");

    if (!gpxInput) return;

    gpxInput.addEventListener("change", function () {
        const file = this.files[0];
        if (!file) return;

        const reader = new FileReader();

        reader.onload = function (event) {
            const parser = new DOMParser();
            const xml = parser.parseFromString(
                event.target.result,
                "application/xml"
            );

            if (xml.querySelector("parsererror")) {
                alert("Invalid GPX file. Please select a valid GPX file.");
                return;
            }

            const points = Array.from(xml.getElementsByTagName("*"))
                .filter(element =>
                    element.localName === "trkpt" ||
                    element.localName === "rtept"
                );

            if (points.length < 2) {
                alert("GPX file must contain at least 2 GPS points.");
                return;
            }

            const coordinates = points.map(point => ({
                lat: parseFloat(point.getAttribute("lat")),
                lon: parseFloat(point.getAttribute("lon")),
                ele: point.getElementsByTagName("*").length
                    ? Array.from(point.getElementsByTagName("*"))
                        .find(el => el.localName === "ele")
                    : null
            }));

            if (coordinates.some(p =>
                !Number.isFinite(p.lat) ||
                !Number.isFinite(p.lon)
            )) {
                alert("Invalid GPS coordinates found in GPX file.");
                return;
            }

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

            let totalDistance = 0;
            let elevationGain = 0;
            let hasElevation = true;

            for (let i = 1; i < coordinates.length; i++) {
                totalDistance += distanceBetween(
                    coordinates[i - 1],
                    coordinates[i]
                );

                const previousEle = coordinates[i - 1].ele;
                const currentEle = coordinates[i].ele;

                if (
                    !previousEle ||
                    !currentEle ||
                    !Number.isFinite(parseFloat(previousEle.textContent)) ||
                    !Number.isFinite(parseFloat(currentEle.textContent))
                ) {
                    hasElevation = false;
                } else {
                    const difference =
                        parseFloat(currentEle.textContent) -
                        parseFloat(previousEle.textContent);

                    if (difference > 0) {
                        elevationGain += difference;
                    }
                }
            }

            const start = coordinates[0];
            const end = coordinates[coordinates.length - 1];

            let details = document.getElementById("gpxRouteDetails");

            if (!details) {
                details = document.createElement("div");
                details.id = "gpxRouteDetails";
                details.style.cssText =
                    "background:#ffffff;padding:20px;margin-top:15px;" +
                    "border-radius:12px;color:#263238;line-height:2;";

                const uploadSection = gpxInput.closest("section") ||
                    gpxInput.parentElement.parentElement;

                uploadSection.appendChild(details);
            }

            details.innerHTML = `
                <h3 style="color:#237a45;">GPX Route Information</h3>
                <p><strong>Total Distance:</strong>
                    ${totalDistance.toFixed(2)} km</p>
                <p><strong>Starting Coordinates:</strong>
                    ${start.lat.toFixed(6)}, ${start.lon.toFixed(6)}</p>
                <p><strong>Ending Coordinates:</strong>
                    ${end.lat.toFixed(6)}, ${end.lon.toFixed(6)}</p>
                <p><strong>Total GPS Points:</strong>
                    ${coordinates.length}</p>
                <p><strong>Elevation Gain:</strong>
                    ${hasElevation
                        ? elevationGain.toFixed(1) + " metres"
                        : "Not available in this GPX file"}</p>
            `;
        };

        reader.readAsText(file);
    });
})();
