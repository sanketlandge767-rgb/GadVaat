
// =====================================
// GADVaat - COMPLETE JAVASCRIPT SYSTEM
// Language + Theme + GPX + Weather + Safety
// =====================================


// =====================================
// 1. LANGUAGE SYSTEM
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

        const placeholder = element.getAttribute(
            `data-${language}-placeholder`
        );

        if (placeholder !== null) {
            element.placeholder = placeholder;
        }
    });

    localStorage.setItem("gadvaat-language", language);

    document.dispatchEvent(
        new CustomEvent("gadvaat-language-changed")
    );
}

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
// 2. DARK / LIGHT MODE
// =====================================

const themeSwitcher = document.getElementById("themeSwitcher");

function changeTheme(theme) {

    document.body.classList.toggle(
        "dark-mode",
        theme === "dark"
    );

    if (themeSwitcher) {

        themeSwitcher.textContent =
            theme === "dark" ? "☀️ Light" : "🌙 Dark";
    }

    localStorage.setItem("gadvaat-theme", theme);
}

const savedTheme =
    localStorage.getItem("gadvaat-theme") || "light";

changeTheme(savedTheme);

if (themeSwitcher) {

    themeSwitcher.addEventListener("click", function () {

        const currentTheme =
            document.body.classList.contains("dark-mode")
                ? "dark"
                : "light";

        changeTheme(
            currentTheme === "dark" ? "light" : "dark"
        );
    });
}


// =====================================
// 3. GPX ROUTE SYSTEM
// Upload + Verification + Elevation + Download
// =====================================

(function () {

    const gpxUpload = document.getElementById("gpxUpload");
    const gpxStatus = document.getElementById("gpxStatus");
    const gpxDownload = document.getElementById("gpxDownload");
    const mapElement = document.getElementById("fortMap");

    let currentGpxPoints = [];

    if (!gpxUpload || !gpxStatus) return;

    const map = window.fortMapInstance;

    let gpxLayer = null;

    if (map && typeof L !== "undefined") {
        gpxLayer = L.layerGroup().addTo(map);
    }


    // Fort coordinates

    const fortLocations = {

        sinhagad: {
            lat: 18.36627,
            lon: 73.75587
        },

        rajgad: {
            lat: 18.24599,
            lon: 73.68219
        },

        torna: {
            lat: 18.27607,
            lon: 73.62271
        }
    };

    const verificationRadius = 5;


    // Distance calculation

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


    // Verify selected fort

    function verifyFortLocation(points) {

        const fortName = (
            mapElement?.dataset.fortName || ""
        ).toLowerCase();

        const selectedFortKey = Object.keys(fortLocations).find(
            name => fortName.includes(name)
        );

        if (!selectedFortKey) {

            return {
                status: "unavailable",
                distance: null
            };
        }

        const fortLocation = fortLocations[selectedFortKey];

        const nearestDistance = Math.min(
            ...points.map(point =>
                distanceBetween(point, fortLocation)
            )
        );

        return {

            status: nearestDistance <= verificationRadius
                ? "pass"
                : "mismatch",

            distance: nearestDistance
        };
    }


    // Elevation graph

    function createElevationGraph(points) {

        const width = 800;
        const height = 280;
        const padding = 55;

        const elevations = points.map(point => point.ele);
        const distances = points.map(point => point.distance);

        const minElevation = Math.min(...elevations);
        const maxElevation = Math.max(...elevations);

        const maxDistance = Math.max(
            distances[distances.length - 1],
            0.01
        );

        const elevationRange = Math.max(
            maxElevation - minElevation,
            1
        );

        const chartWidth = width - padding * 2;
        const chartHeight = height - padding * 2;

        const coordinates = points.map(point => {

            const x =
                padding +
                (point.distance / maxDistance) * chartWidth;

            const y =
                height -
                padding -
                ((point.ele - minElevation) / elevationRange) *
                chartHeight;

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


    // GPX upload

    gpxUpload.addEventListener("change", function (event) {

        const file = event.target.files[0];

        currentGpxPoints = [];

        if (gpxDownload) {
            gpxDownload.disabled = true;
        }

        const oldDetails =
            document.getElementById("gpxRouteDetails");

        if (oldDetails) {
            oldDetails.remove();
        }

        if (gpxLayer) {
            gpxLayer.clearLayers();
        }

        if (!file) return;

        if (!file.name.toLowerCase().endsWith(".gpx")) {

            gpxStatus.textContent =
                "Please select a GPX file.";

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

                let rawPoints = Array.from(
                    xml.getElementsByTagName("*")
                ).filter(element => element.localName === "trkpt");

                if (rawPoints.length === 0) {

                    rawPoints = Array.from(
                        xml.getElementsByTagName("*")
                    ).filter(element => element.localName === "rtept");
                }

                if (rawPoints.length < 2) {
                    throw new Error(
                        "At least 2 GPS points are required."
                    );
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

                        ele: Number.isFinite(elevation)
                            ? elevation
                            : null,

                        distance: 0
                    };
                });

                const invalidCoordinates = points.some(point =>

                    !Number.isFinite(point.lat) ||
                    !Number.isFinite(point.lon) ||
                    Math.abs(point.lat) > 90 ||
                    Math.abs(point.lon) > 180
                );

                if (invalidCoordinates) {
                    throw new Error(
                        "Invalid GPS coordinates found."
                    );
                }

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


                // Verify GPX location

                const verification =
                    verifyFortLocation(points);

                let verificationHTML = "";

                if (verification.status === "pass") {

                    verificationHTML = `
                        <div style="
                            padding:14px;
                            margin:15px 0;
                            border-radius:8px;
                            background:#dff5e5;
                            color:#176b35;
                        ">

                            <strong>
                                ✓ Location Check Passed
                            </strong>

                            <p>
                                GPX route is within
                                ${verificationRadius} km
                                of the selected fort marker.
                            </p>

                            <p>
                                Nearest distance:
                                ${verification.distance.toFixed(2)} km
                            </p>

                        </div>
                    `;

                } else if (verification.status === "mismatch") {

                    verificationHTML = `
                        <div style="
                            padding:14px;
                            margin:15px 0;
                            border-radius:8px;
                            background:#ffe5e5;
                            color:#a32020;
                        ">

                            <strong>
                                ⚠ Location Mismatch
                            </strong>

                            <p>
                                This GPX route does not appear near
                                the selected fort.
                            </p>

                            <p>
                                Nearest distance:
                                ${verification.distance.toFixed(2)} km
                            </p>

                            <p>
                                Please check the uploaded GPX file.
                            </p>

                        </div>
                    `;

                } else {

                    verificationHTML = `
                        <p style="color:#b7791f;margin:15px 0;">
                            Location check is unavailable for this fort.
                        </p>
                    `;
                }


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


                // Create route details

                const details = document.createElement("div");

                details.id = "gpxRouteDetails";

                gpxUpload.parentElement.appendChild(details);

                const hasElevation = points.every(
                    point => point.ele !== null
                );

                const elevationHTML = hasElevation

                    ? `
                        <p>
                            <strong>Elevation Gain:</strong>
                            ${elevationGain.toFixed(1)} metres
                        </p>

                        ${createElevationGraph(points)}
                    `

                    : `
                        <p>
                            <strong>Elevation Gain:</strong>
                            Not available in this GPX file
                        </p>

                        <p style="margin-top:15px;color:#b7791f;">
                            Elevation profile cannot be displayed because
                            this GPX file does not contain elevation data.
                        </p>
                    `;

                details.style.cssText = `
                    background: ${
                        document.body.classList.contains("dark-mode")
                            ? "#24332a"
                            : "#ffffff"
                    };

                    color: ${
                        document.body.classList.contains("dark-mode")
                            ? "#ffffff"
                            : "#263238"
                    };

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

                    ${verificationHTML}

                    <p>
                        <strong>Total Distance:</strong>
                        ${totalDistance.toFixed(2)} km
                    </p>

                    <p>
                        <strong>Starting Coordinates:</strong>
                        ${start.lat.toFixed(6)}, ${start.lon.toFixed(6)}
                    </p>

                    <p>
                        <strong>Ending Coordinates:</strong>
                        ${end.lat.toFixed(6)}, ${end.lon.toFixed(6)}
                    </p>

                    <p>
                        <strong>Total GPS Points:</strong>
                        ${points.length}
                    </p>

                    ${elevationHTML}

                    <p style="margin-top:15px;font-size:13px;opacity:0.8;">
                        Elevation values are taken from the uploaded GPX file.
                        They are not independently verified.
                    </p>

                    <p style="margin-top:8px;font-size:13px;opacity:0.8;">
                        Location check only compares uploaded GPS points
                        with the approximate fort marker. It does not verify
                        the official trekking trail or its safety.
                    </p>
                `;

                currentGpxPoints = points;

                if (gpxDownload) {
                    gpxDownload.disabled = false;
                }

                gpxStatus.textContent =
                    "GPX trail and route information loaded successfully!";

                gpxStatus.style.color = "green";

            } catch (error) {

                currentGpxPoints = [];

                if (gpxDownload) {
                    gpxDownload.disabled = true;
                }

                gpxStatus.textContent =
                    "Unable to load GPX: " + error.message;

                gpxStatus.style.color = "red";
            }
        };

        reader.onerror = function () {

            currentGpxPoints = [];

            if (gpxDownload) {
                gpxDownload.disabled = true;
            }

            gpxStatus.textContent =
                "Unable to read this file.";

            gpxStatus.style.color = "red";
        };

        reader.readAsText(file);

    });


    // Download GPX

    if (gpxDownload) {

        gpxDownload.addEventListener("click", function () {

            if (currentGpxPoints.length < 2) {

                alert(
                    "Please upload a valid GPX route first."
                );

                return;
            }

            const trackPoints = currentGpxPoints.map(point => {

                const elevation = point.ele !== null
                    ? `\n            <ele>${point.ele}</ele>`
                    : "";

                return `
        <trkpt lat="${point.lat}" lon="${point.lon}">${elevation}
        </trkpt>`;
            }).join("\n");

            const gpxContent = `<?xml version="1.0" encoding="UTF-8"?>

<gpx
    version="1.1"
    creator="GadVaat"
    xmlns="http://www.topografix.com/GPX/1/1">

    <metadata>
        <name>GadVaat Trek Route</name>
    </metadata>

    <trk>
        <name>GadVaat Trekking Trail</name>

        <trkseg>
            ${trackPoints}
        </trkseg>

    </trk>

</gpx>`;

            const blob = new Blob(
                [gpxContent],
                {
                    type: "application/gpx+xml;charset=utf-8"
                }
            );

            const url = URL.createObjectURL(blob);

            const link = document.createElement("a");

            const fortName = mapElement
                ? mapElement.dataset.fortName
                : "fort";

            const safeFortName = (fortName || "fort")
                .replace(/[^a-z0-9]/gi, "-")
                .replace(/-+/g, "-")
                .replace(/^-|-$/g, "")
                .toLowerCase();

            link.href = url;

            link.download =
                `${safeFortName || "fort"}-trek-route.gpx`;

            document.body.appendChild(link);

            link.click();

            document.body.removeChild(link);

            setTimeout(function () {
                URL.revokeObjectURL(url);
            }, 1000);

        });
    }

})();


// =====================================
// 4. LIVE WEATHER SYSTEM
// Open-Meteo API - Free
// =====================================

(function () {

    const weatherTemperature =
        document.getElementById("weatherTemperature");

    const weatherCondition =
        document.getElementById("weatherCondition");

    const weatherRain =
        document.getElementById("weatherRain");

    const weatherWind =
        document.getElementById("weatherWind");

    const weatherAdvice =
        document.getElementById("weatherAdvice");

    const weatherUpdated =
        document.getElementById("weatherUpdated");

    const refreshWeather =
        document.getElementById("refreshWeather");

    if (!weatherTemperature || !weatherCondition) return;

    const fortName = (
        document.getElementById("fortMap")?.dataset.fortName || ""
    ).toLowerCase();

    const locations = {

        sinhagad: {
            lat: 18.36627,
            lon: 73.75587
        },

        rajgad: {
            lat: 18.24599,
            lon: 73.68219
        },

        torna: {
            lat: 18.27607,
            lon: 73.62271
        }
    };

    const selectedFort = Object.keys(locations).find(
        name => fortName.includes(name)
    );

    if (!selectedFort) return;

    const location = locations[selectedFort];


    // Weather translations

    const translations = {

        en: {
            loading: "Loading weather...",
            unavailable: "Weather information unavailable.",
            rain: "Rain probability is high. Trek carefully.",
            wind: "Strong winds expected. Be cautious.",
            heat: "High temperature. Carry sufficient water.",
            safe: "No major weather warning currently.",
            updated: "Last updated:"
        },

        mr: {
            loading: "हवामान माहिती लोड होत आहे...",
            unavailable: "हवामान माहिती उपलब्ध नाही.",
            rain: "पावसाची शक्यता जास्त आहे. काळजीपूर्वक ट्रेक करा.",
            wind: "जोरदार वारे अपेक्षित आहेत. सावध राहा.",
            heat: "तापमान जास्त आहे. पुरेसे पाणी सोबत ठेवा.",
            safe: "सध्या हवामानाचा मोठा इशारा नाही.",
            updated: "शेवटचे अपडेट:"
        },

        hi: {
            loading: "मौसम की जानकारी लोड हो रही है...",
            unavailable: "मौसम की जानकारी उपलब्ध नहीं है।",
            rain: "बारिश की संभावना अधिक है। सावधानी से ट्रेक करें।",
            wind: "तेज हवाएं चल सकती हैं। सावधान रहें।",
            heat: "तापमान अधिक है। पर्याप्त पानी साथ रखें।",
            safe: "फिलहाल मौसम की कोई बड़ी चेतावनी नहीं है।",
            updated: "आखिरी अपडेट:"
        }
    };


    // Weather conditions

    const conditions = {

        0: ["Clear sky", "स्वच्छ आकाश", "साफ आसमान"],
        1: ["Mainly clear", "मुख्यतः निरभ्र", "मुख्यतः साफ"],
        2: ["Partly cloudy", "अंशतः ढगाळ", "आंशिक बादल"],
        3: ["Overcast", "ढगाळ", "बादल छाए हुए"],
        45: ["Fog", "धुके", "कोहरा"],
        48: ["Depositing rime fog", "धुके", "कोहरा"],
        51: ["Light drizzle", "हलकी रिमझिम", "हल्की बूंदाबांदी"],
        53: ["Moderate drizzle", "मध्यम रिमझिम", "मध्यम बूंदाबांदी"],
        55: ["Dense drizzle", "जोरदार रिमझिम", "तेज बूंदाबांदी"],
        61: ["Slight rain", "हलका पाऊस", "हल्की बारिश"],
        63: ["Moderate rain", "मध्यम पाऊस", "मध्यम बारिश"],
        65: ["Heavy rain", "मुसळधार पाऊस", "भारी बारिश"],
        71: ["Slight snowfall", "हलकी बर्फवृष्टी", "हल्की बर्फबारी"],
        73: ["Moderate snowfall", "मध्यम बर्फवृष्टी", "मध्यम बर्फबारी"],
        75: ["Heavy snowfall", "जोरदार बर्फवृष्टी", "भारी बर्फबारी"],
        80: ["Rain showers", "पावसाच्या सरी", "बारिश की बौछारें"],
        81: ["Moderate rain showers", "मध्यम पावसाच्या सरी", "मध्यम बारिश"],
        82: ["Heavy rain showers", "जोरदार पावसाच्या सरी", "तेज बारिश"],
        95: ["Thunderstorm", "वादळी पाऊस", "आंधी-तूफान"],
        96: ["Thunderstorm with hail", "गारांसह वादळ", "ओलों के साथ तूफान"],
        99: ["Heavy thunderstorm", "तीव्र वादळ", "तेज तूफान"]
    };


    function getLanguage() {
        return localStorage.getItem("gadvaat-language") || "en";
    }


    function showWeatherMessage(message, color) {

        if (!weatherAdvice) return;

        weatherAdvice.textContent = message;
        weatherAdvice.style.color = color;
    }


    async function loadWeather() {

        const language = getLanguage();

        const text =
            translations[language] || translations.en;

        weatherTemperature.textContent = text.loading;
        weatherCondition.textContent = text.loading;

        if (weatherRain) weatherRain.textContent = "--";
        if (weatherWind) weatherWind.textContent = "--";
        if (weatherUpdated) weatherUpdated.textContent = "";

        if (refreshWeather) {
            refreshWeather.disabled = true;
        }

        try {

            const params = new URLSearchParams({

                latitude: location.lat,

                longitude: location.lon,

                current: [
                    "temperature_2m",
                    "apparent_temperature",
                    "relative_humidity_2m",
                    "precipitation",
                    "weather_code",
                    "wind_speed_10m",
                    "wind_gusts_10m"
                ].join(","),

                hourly: "precipitation_probability",

                forecast_days: "1",

                timezone: "auto"
            });

            const response = await fetch(
                `https://api.open-meteo.com/v1/forecast?${params}`
            );

            if (!response.ok) {
                throw new Error("Weather API request failed");
            }

            const data = await response.json();

            if (!data.current) {
                throw new Error("Weather data unavailable");
            }

            const current = data.current;

            const code = current.weather_code;

            const condition = conditions[code] || [
                "Weather condition unavailable",
                "हवामान माहिती उपलब्ध नाही",
                "मौसम की जानकारी उपलब्ध नहीं"
            ];

            const languageIndex = {
                en: 0,
                mr: 1,
                hi: 2
            }[language] ?? 0;

            weatherTemperature.textContent =
                `${current.temperature_2m}°C`;

            weatherCondition.textContent =
                condition[languageIndex];


            // Find nearest hourly rain probability

            let rainProbability = null;

            if (
                data.hourly?.time &&
                data.hourly?.precipitation_probability
            ) {

                const currentTime =
                    new Date(current.time).getTime();

                let nearestIndex = 0;
                let smallestDifference = Infinity;

                data.hourly.time.forEach((time, index) => {

                    const difference = Math.abs(
                        new Date(time).getTime() - currentTime
                    );

                    if (difference < smallestDifference) {

                        smallestDifference = difference;
                        nearestIndex = index;
                    }
                });

                rainProbability =
                    data.hourly.precipitation_probability[nearestIndex];
            }

            if (weatherRain) {

                weatherRain.textContent =
                    rainProbability !== null
                        ? `${rainProbability}%`
                        : "Not available";
            }

            if (weatherWind) {

                weatherWind.textContent =
                    `${current.wind_speed_10m} km/h`;
            }


            // Weather advice

            if (
                code >= 95 ||
                (rainProbability !== null && rainProbability >= 60)
            ) {

                showWeatherMessage(
                    text.rain,
                    "#dc3545"
                );

            } else if (current.wind_speed_10m >= 35) {

                showWeatherMessage(
                    text.wind,
                    "#dc3545"
                );

            } else if (current.temperature_2m >= 35) {

                showWeatherMessage(
                    text.heat,
                    "#d97706"
                );

            } else {

                showWeatherMessage(
                    text.safe,
                    "#218838"
                );
            }

            if (weatherUpdated) {

                weatherUpdated.textContent =
                    `${text.updated} ${current.time.replace("T", " ")}`;
            }

            // Notify the safety alert system

            document.dispatchEvent(
                new CustomEvent("gadvaat-weather-updated")
            );

        } catch (error) {

            weatherTemperature.textContent = "--";
            weatherCondition.textContent = text.unavailable;

            if (weatherRain) weatherRain.textContent = "--";
            if (weatherWind) weatherWind.textContent = "--";

            showWeatherMessage(
                text.unavailable,
                "#dc3545"
            );

            console.error(
                "GadVaat Weather Error:",
                error
            );

            document.dispatchEvent(
                new CustomEvent("gadvaat-weather-updated")
            );

        } finally {

            if (refreshWeather) {
                refreshWeather.disabled = false;
            }
        }
    }


    if (refreshWeather) {

        refreshWeather.addEventListener(
            "click",
            loadWeather
        );
    }

    document.addEventListener(
        "gadvaat-language-changed",
        loadWeather
    );

    loadWeather();

})();


// =====================================
// 5. TREKKING SAFETY ALERT SYSTEM
// Automatic Weather-Based Alerts
// =====================================

(function () {

    const weatherSection =
        document.getElementById("weatherSection");

    if (!weatherSection) return;

    let safetyBox =
        document.getElementById("trekSafetyAlerts");

    if (!safetyBox) {

        safetyBox = document.createElement("div");

        safetyBox.id = "trekSafetyAlerts";

        safetyBox.style.cssText = `
            padding: 18px;
            margin-top: 20px;
            border-radius: 12px;
            border: 1px solid #cccccc;
            line-height: 1.8;
        `;

        weatherSection.appendChild(safetyBox);
    }


    // Safety alert translations

    const messages = {

        en: {

            title: "Trekking Safety Alerts",

            rain: "Heavy rain expected. Avoid trekking during heavy rainfall.",

            wind: "Strong winds expected. Avoid exposed ridges and steep sections.",

            heat: "High temperature. Carry enough drinking water.",

            storm: "Thunderstorm warning. Do not trek during thunderstorms.",

            cold: "Very cold conditions. Carry warm clothing.",

            safe: "No major weather alert detected. Check local conditions before trekking.",

            unavailable: "Weather information unavailable. Safety check cannot be completed.",

            disclaimer: "Weather alerts are guidance only, not a guarantee of trekking safety."
        },

        mr: {

            title: "ट्रेकिंग सुरक्षा सूचना",

            rain: "मुसळधार पावसाची शक्यता. जोरदार पावसात ट्रेक टाळा.",

            wind: "जोरदार वारे अपेक्षित आहेत. उघड्या कड्यांपासून दूर राहा.",

            heat: "तापमान जास्त आहे. पुरेसे पिण्याचे पाणी ठेवा.",

            storm: "वादळाचा इशारा. विजांच्या कडकडाटात ट्रेक करू नका.",

            cold: "खूप थंडी आहे. उबदार कपडे सोबत ठेवा.",

            safe: "हवामानाचा मोठा इशारा आढळला नाही. ट्रेकपूर्वी स्थानिक परिस्थिती तपासा.",

            unavailable: "हवामान माहिती उपलब्ध नाही. सुरक्षा तपासणी करता येत नाही.",

            disclaimer: "या सूचना केवळ मार्गदर्शनासाठी आहेत. ट्रेकिंग सुरक्षिततेची हमी नाही."
        },

        hi: {

            title: "ट्रेकिंग सुरक्षा अलर्ट",

            rain: "भारी बारिश की संभावना। तेज बारिश में ट्रेक न करें।",

            wind: "तेज हवाएं चल सकती हैं। खुले पहाड़ी किनारों से दूर रहें।",

            heat: "तापमान अधिक है। पर्याप्त पीने का पानी साथ रखें।",

            storm: "तूफान की चेतावनी। बिजली चमकने के दौरान ट्रेक न करें।",

            cold: "बहुत ठंड है। गर्म कपड़े साथ रखें।",

            safe: "कोई बड़ा मौसम अलर्ट नहीं मिला। ट्रेक से पहले स्थानीय स्थिति जांचें।",

            unavailable: "मौसम की जानकारी उपलब्ध नहीं है। सुरक्षा जांच नहीं हो सकती।",

            disclaimer: "ये अलर्ट केवल मार्गदर्शन हैं, ट्रेकिंग सुरक्षा की गारंटी नहीं।"
        }
    };


    function updateSafetyAlerts() {

        const language =
            localStorage.getItem("gadvaat-language") || "en";

        const text =
            messages[language] || messages.en;

        const temperatureElement =
            document.getElementById("weatherTemperature");

        const conditionElement =
            document.getElementById("weatherCondition");

        const rainElement =
            document.getElementById("weatherRain");

        const windElement =
            document.getElementById("weatherWind");

        safetyBox.innerHTML = "";

        const heading = document.createElement("h3");

        heading.textContent =
            "🛡️ " + text.title;

        heading.style.marginBottom = "12px";

        safetyBox.appendChild(heading);


        // Read weather values

        const temperature = parseFloat(
            temperatureElement?.textContent
        );

        const rain = parseFloat(
            rainElement?.textContent
        );

        const wind = parseFloat(
            windElement?.textContent
        );

        const condition =
            conditionElement?.textContent || "";


        // Check weather availability

        const unavailable =
            !Number.isFinite(temperature) ||
            !Number.isFinite(wind) ||
            !condition ||
            condition.toLowerCase().includes("loading") ||
            condition.toLowerCase().includes("unavailable") ||
            condition.includes("लोड") ||
            condition.includes("लोड हो") ||
            condition.includes("उपलब्ध नाही") ||
            condition.includes("उपलब्ध नहीं");

        if (unavailable) {

            const warning = document.createElement("p");

            warning.textContent =
                "⚠️ " + text.unavailable;

            safetyBox.appendChild(warning);

            return;
        }


        // Generate alerts

        const alerts = [];

        if (
            Number.isFinite(rain) &&
            rain >= 60
        ) {

            alerts.push({
                icon: "🌧️",
                message: text.rain,
                color: "#dc3545"
            });
        }

        if (wind >= 35) {

            alerts.push({
                icon: "💨",
                message: text.wind,
                color: "#dc3545"
            });
        }

        if (temperature >= 35) {

            alerts.push({
                icon: "🌡️",
                message: text.heat,
                color: "#d97706"
            });
        }

        if (temperature <= 5) {

            alerts.push({
                icon: "🥶",
                message: text.cold,
                color: "#2563eb"
            });
        }


        // Thunderstorm detection

        const thunderstormCodes = [
            "Thunderstorm",
            "वादळी पाऊस",
            "आंधी-तूफान",
            "तूफान",
            "वादळ"
        ];

        if (
            thunderstormCodes.some(word =>
                condition.includes(word)
            )
        ) {

            alerts.push({
                icon: "⛈️",
                message: text.storm,
                color: "#dc3545"
            });
        }


        // Display alerts

        if (alerts.length === 0) {

            alerts.push({
                icon: "✅",
                message: text.safe,
                color: "#218838"
            });
        }

        alerts.forEach(alert => {

            const item = document.createElement("p");

            item.textContent =
                `${alert.icon} ${alert.message}`;

            item.style.color = alert.color;
            item.style.margin = "10px 0";

            safetyBox.appendChild(item);
        });


        // Disclaimer

        const disclaimer = document.createElement("p");

        disclaimer.textContent =
            "ℹ️ " + text.disclaimer;

        disclaimer.style.cssText = `
            font-size: 12px;
            opacity: 0.75;
            margin-top: 15px;
        `;

        safetyBox.appendChild(disclaimer);
    }


    // Update alerts after weather loads or refreshes

    document.addEventListener(
        "gadvaat-weather-updated",
        updateSafetyAlerts
    );


    // Update alerts after language changes

    document.addEventListener(
        "gadvaat-language-changed",
        updateSafetyAlerts
    );


    // Initial display

    updateSafetyAlerts();

})();
