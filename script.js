//script
// =======================================
// STORAGE INIT
// =======================================

function initStorage() {
if (!localStorage.getItem("collections")) {
localStorage.setItem("collections"

, JSON.stringify([]));

}

if (!localStorage.getItem("scores")) {
localStorage.setItem("scores"

, JSON.stringify({}));

}

if (!localStorage.getItem("reports")) {
localStorage.setItem("reports"

, JSON.stringify([]));

}
}

initStorage();

// =======================================
// HOUSE DATABASE
// =======================================

const houseDatabase = {
// =========================
// HILL VIEW
// =========================

H001: { area: "Hill View"

, lat: 12.971601, lng: 77.594601 },

H002: { area: "Hill View"

, lat: 12.97162, lng: 77.59462 },

H003: { area: "Hill View"

, lat: 12.97164, lng: 77.59464 },

H004: { area: "Hill View"

, lat: 12.97166, lng: 77.59466 },

H005: { area: "Hill View"

, lat: 12.97168, lng: 77.59468 },

H006: { area: "Hill View"

, lat: 12.9717, lng: 77.5947 },

H007: { area: "Hill View"

, lat: 12.97172, lng: 77.59472 },

H008: { area: "Hill View"

, lat: 12.97174, lng: 77.59474 },

H009: { area: "Hill View"

, lat: 12.97176, lng: 77.59476 },

H010: { area: "Hill View"

, lat: 12.97178, lng: 77.59478 },

// =========================
// GREEN PARK
// =========================

G001: { area: "Green Park"

, lat: 14.8413, lng: 74.1317 },

G002: { area: "Green Park"

, lat: 12.97202, lng: 77.59502 },

G003: { area: "Green Park"

, lat: 12.97204, lng: 77.59504 },

G004: { area: "Green Park"

, lat: 12.97206, lng: 77.59506 },

G005: { area: "Green Park"

, lat: 12.97208, lng: 77.59508 },

G006: { area: "Green Park"

, lat: 12.9721, lng: 77.5951 },

G007: { area: "Green Park"

, lat: 12.97212, lng: 77.59512 },

G008: { area: "Green Park"

, lat: 12.97214, lng: 77.59514 },

G009: { area: "Green Park"

, lat: 12.97216, lng: 77.59516 },

G010: { area: "Green Park"

, lat: 12.97218, lng: 77.59518 },

// =========================
// LAKE SIDE
// =========================

L001: { area: "Lake Side"

, lat: 12.973001, lng: 77.596001 },

L002: { area: "Lake Side"

, lat: 12.97302, lng: 77.59602 },

L003: { area: "Lake Side"

, lat: 12.97304, lng: 77.59604 },

L004: { area: "Lake Side"

, lat: 12.97306, lng: 77.59606 },

L005: { area: "Lake Side"

, lat: 12.97308, lng: 77.59608 },

L006: { area: "Lake Side"

, lat: 12.9731, lng: 77.5961 },

L007: { area: "Lake Side"

, lat: 12.97312, lng: 77.59612 },

L008: { area: "Lake Side"

, lat: 12.97314, lng: 77.59614 },

L009: { area: "Lake Side"

, lat: 12.97316, lng: 77.59616 },

L010: { area: "Lake Side"

, lat: 12.97318, lng: 77.59618 },

// =========================
// SUNRISE COLONY
// =========================

S001: { area: "Sunrise Colony"

, lat: 12.974001, lng:

77.597001 },
S002: { area: "Sunrise Colony"

, lat: 12.97402, lng: 77.59702 },

S003: { area: "Sunrise Colony"

, lat: 12.97404, lng: 77.59704 },

S004: { area: "Sunrise Colony"

, lat: 12.97406, lng: 77.59706 },

S005: { area: "Sunrise Colony"

, lat: 12.97408, lng: 77.59708 },

S006: { area: "Sunrise Colony"

, lat: 12.9741, lng: 77.5971 },

S007: { area: "Sunrise Colony"

, lat: 12.97412, lng: 77.59712 },

S008: { area: "Sunrise Colony"

, lat: 12.97414, lng: 77.59714 },

S009: { area: "Sunrise Colony"

, lat: 12.97416, lng: 77.59716 },

S010: { area: "Sunrise Colony"

, lat: 12.97418, lng: 77.59718 },

// =========================
// ROYAL ENCLAVE

// =========================

R001: { area: "Royal Enclave"

, lat: 12.975001, lng:

77.598001 },
R002: { area: "Royal Enclave"

, lat: 12.97502, lng: 77.59802 },

R003: { area: "Royal Enclave"

, lat: 12.97504, lng: 77.59804 },

R004: { area: "Royal Enclave"

, lat: 12.97506, lng: 77.59806 },

R005: { area: "Royal Enclave"

, lat: 12.97508, lng: 77.59808 },

R006: { area: "Royal Enclave"

, lat: 12.9751, lng: 77.5981 },

R007: { area: "Royal Enclave"

, lat: 12.97512, lng: 77.59812 },

R008: { area: "Royal Enclave"

, lat: 12.97514, lng: 77.59814 },

R009: { area: "Royal Enclave"

, lat: 12.97516, lng: 77.59816 },

R010: { area: "Royal Enclave"

, lat: 12.97518, lng: 77.59818 },

// =========================
// PALM MEADOWS
// =========================

P001: { area: "Palm Meadows"

, lat: 12.976001, lng: 77.599001 },

P002: { area: "Palm Meadows"

, lat: 12.97602, lng: 77.59902 },

P003: { area: "Palm Meadows"

, lat: 12.97604, lng: 77.59904 },

P004: { area: "Palm Meadows"

, lat: 12.97606, lng: 77.59906 },

P005: { area: "Palm Meadows"

, lat: 12.97608, lng: 77.59908 },

P006: { area: "Palm Meadows"

, lat: 12.9761, lng: 77.5991 },

P007: { area: "Palm Meadows"

, lat: 12.97612, lng: 77.59912 },

P008: { area: "Palm Meadows"

, lat: 12.97614, lng: 77.59914 },

P009: { area: "Palm Meadows"

, lat: 12.97616, lng: 77.59916 },

P010: { area: "Palm Meadows"

, lat: 12.97618, lng: 77.59918 },

};

// =======================================
// GPS
// =======================================

function captureGPS() {
const btn = document.getElementById("captureGps");

navigator.geolocation.getCurrentPosition(
function (position) {
const lat = position.coords.latitude;
const lng = position.coords.longitude;
const accuracy = position.coords.accuracy;

document.getElementById("latitude").innerText =

lat.toFixed(6);

document.getElementById("longitude").innerText =

lng.toFixed(6);

document.getElementById("accuracy").innerText =

accuracy.toFixed(1) + "m";

document.getElementById("gpsLat").value = lat;
document.getElementById("gpsLng").value = lng;

document.getElementById("gpsDisplay").classList.remove("hidden");

btn.innerText = "✅ GPS Captured";
},

function () {
alert("Unable to capture GPS");
},

{
enableHighAccuracy: true,
},
);
}

// =======================================
// PHOTO PREVIEW
// =======================================

function handlePhotoUpload(event) {
const file = event.target.files[0];

if (!file) return;

const reader = new FileReader();

reader.onload = function (e) {
document.getElementById("previewImg").src = e.target.result;

document.getElementById("photoPreview").classList.remove("hidden"
);
};

reader.readAsDataURL(file);
}

// =======================================
// SCORE SYSTEM
// =======================================

function updateScore(houseId, wasteType) {
const scores = JSON.parse(localStorage.getItem("scores"));

if (!scores[houseId]) {
scores[houseId] = 100;
}

if (wasteType === "segregated") {
scores[houseId] += 5;
} else if (wasteType === "wet" || wasteType === "dry") {
scores[houseId] += 2;
} else if (wasteType === "mixed") {
scores[houseId] -= 5;
} else if (wasteType === "missed") {
scores[houseId] -= 10;
}

if (scores[houseId] > 100) {
scores[houseId] = 100;
}

if (scores[houseId] < 0) {
scores[houseId] = 0;
}

localStorage.setItem("scores"

, JSON.stringify(scores));

}

// =======================================
// DISTANCE CALCULATION
// =======================================

function calculateDistance(lat1, lon1, lat2, lon2) {
const R = 6371000;

const dLat = ((lat2 - lat1) * Math.PI) / 180;
const dLon = ((lon2 - lon1) * Math.PI) / 180;

const a =
Math.sin(dLat / 2) * Math.sin(dLat / 2) +

Math.cos((lat1 * Math.PI) / 180) *
Math.cos((lat2 * Math.PI) / 180) *
Math.sin(dLon / 2) *
Math.sin(dLon / 2);

const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

return R * c;
}

// =======================================
// COLLECTION SUBMIT
// =======================================

function handleCollectionSubmit(event) {
event.preventDefault();

const collectorId =
document.getElementById("collectorId").value;

const houseId =
document.getElementById("houseId").value.toUpperCase();

const wasteType = document.getElementById("wasteType").value;

const lat =
parseFloat(document.getElementById("gpsLat").value);

const lng =
parseFloat(document.getElementById("gpsLng").value);

if (!houseDatabase[houseId]) {
alert("Invalid House ID");

return;
}

if (isNaN(lat) || isNaN(lng)) {
alert("Capture GPS First");

return;
}

const house = houseDatabase[houseId];

const distance = calculateDistance(lat, lng, house.lat,
house.lng);

if (distance > 15) {
alert("Collector not within 15 meters");

return;
}

const collections =
JSON.parse(localStorage.getItem("collections"));

collections.push({
collectorId,
houseId,
area: house.area,
wasteType,
latitude: lat,
longitude: lng,
timestamp: new Date().toISOString(),
});

localStorage.setItem("collections"
,

JSON.stringify(collections));

updateScore(houseId, wasteType);

alert("Collection Submitted Successfully");

document.getElementById("collectionForm").reset();

document.getElementById("gpsDisplay").classList.add("hidden");

document.getElementById("photoPreview").classList.add("hidden");

document.getElementById("captureGps").innerText = "CaptureGPS";
}

// =======================================
// RESIDENT SEARCH
// =======================================

function searchHouse() {

const houseId =
document.getElementById("searchHouseId").value.toUpperCase();

const collections =
JSON.parse(localStorage.getItem("collections"));

const scores = JSON.parse(localStorage.getItem("scores"));

const filtered = collections.filter((c) => c.houseId ===
houseId);
const mixedCount = filtered.filter((c) => c.wasteType ===
"mixed").length;

const penaltyCard = document.getElementById("penaltyCard");

const penaltyMessage =
document.getElementById("penaltyMessage");

if (mixedCount >= 5) {
penaltyCard.classList.remove("hidden");

penaltyMessage.innerText =
"🚫 Municipal Penalty Alert: Repeated mixed wastedetected.";
} else if (mixedCount >= 3) {
penaltyCard.classList.remove("hidden");

penaltyMessage.innerText = "⚠ Serious Warning: Segregatewaste properly.";
} else if (mixedCount >= 1) {
penaltyCard.classList.remove("hidden");

penaltyMessage.innerText = "⚠ Warning: Mixed wastedetected.";
} else {
penaltyCard.classList.add("hidden");
}

document.getElementById("residentData").classList.remove("hidden"
);

document.getElementById("cleanlinessScore").innerText =
scores[houseId] || 100;

document.getElementById("scoreProgress").style.width =
(scores[houseId] || 100) + "%";

document.getElementById("wetCount").innerText =
filtered.filter(

(c) => c.wasteType === "wet"
,

).length;

document.getElementById("dryCount").innerText =
filtered.filter(

(c) => c.wasteType === "dry"
,

).length;

document.getElementById("segregatedCount").innerText =
filtered.filter(

(c) => c.wasteType === "segregated"
,

).length;

document.getElementById("mixedCount").innerText =
filtered.filter(

(c) => c.wasteType === "mixed"
,

).length;

const tbody = document.getElementById("historyBody");

tbody.innerHTML = "";

filtered.reverse().forEach((record) => {
tbody.innerHTML += `

<tr>

<td>
${new Date(record.timestamp).toLocaleString()}
</td>

<td>
${record.wasteType}
</td>

<td>
${record.collectorId}
</td>

</tr>

`;
});

// LOAD AREA RANKING

loadResidentRanking(houseId);

// SAVE CURRENT HOUSE

document.getElementById("residentData").dataset.houseId =
houseId;
}

// =======================================
// REPORT MISSED
// =======================================
// =======================================
// AREA RANKING + BADGES
// =======================================

function loadResidentRanking(houseId) {
const scores = JSON.parse(localStorage.getItem("scores"));

const area = houseDatabase[houseId].area;

const areaHouses = [];

Object.keys(houseDatabase).forEach((id) => {
if (houseDatabase[id].area === area) {
areaHouses.push({
houseId: id,

score: scores[id] || 100,
});
}
});

// SORT BY SCORE

areaHouses.sort((a, b) => b.score - a.score);

// FIND RANK

const rank = areaHouses.findIndex((h) => h.houseId === houseId)
+ 1;

// SHOW RANK

document.getElementById("residentRank").innerText = rank;

// CURRENT SCORE

const score = scores[houseId] || 100;
if (score >= 95) {
showNotification("🏆 You are among the cleanest residents inyour area");
}

const badge = document.getElementById("residentBadge");

// RESET BADGE CLASS

badge.className = "resident-badge";

// BADGE SYSTEM

if (score >= 95) {
badge.innerText = "🌿 Eco Champion";

badge.classList.add("badge-eco");
} else if (score >= 85) {
badge.innerText = "🏅 Green Guardian";

badge.classList.add("badge-gold");
} else if (score >= 70) {
badge.innerText = "♻ Segregation Star";

badge.classList.add("badge-silver");
} else {
badge.innerText = "⚠ Needs Improvement";

badge.classList.add("badge-warning");
}

// AREA TEXT

document.getElementById("rankAreaText").innerText =
`Rank #${rank} in ${area}`;

}

function reportMissed() {
const houseId =
document.getElementById("residentData").dataset.houseId;

const reports = JSON.parse(localStorage.getItem("reports"));

reports.push({
houseId,
area: houseDatabase[houseId].area,
timestamp: new Date().toISOString(),
});

localStorage.setItem("reports"

, JSON.stringify(reports));

updateScore(houseId,

"missed");

alert("Missed Collection Reported");
}

// =======================================
// ADMIN DASHBOARD
// =======================================

function loadAdmin() {
const leaderboard = document.getElementById("leaderboard");

if (!leaderboard) return;

const collections =
JSON.parse(localStorage.getItem("collections"));

const reports = JSON.parse(localStorage.getItem("reports"));
// TODAY REPORTS ONLY

const today =
new Date().toDateString();

const todayReports =
reports.filter(r =>

new Date(r.timestamp)
.toDateString() === today
);

const scores = JSON.parse(localStorage.getItem("scores"));
const segregatedCollections = collections.filter(
(c) => c.wasteType === "segregated"
,

).length;

const carbonSaved = segregatedCollections * 2;

const carbonElement = document.getElementById("carbonSaved");

if (carbonElement) {
carbonElement.innerText = carbonSaved + " KG";
}

// CITY SCORE

let total = 0;
let count = 0;

Object.values(scores).forEach((score) => {
total += score;
count++;
});

const cityScore = count ? Math.round(total / count) : 100;

document.getElementById("cityScore").innerText = cityScore +
"%";

// REPORTS

// document.getElementById("missedReports").innerText =
reports.length;
document.getElementById(
"missedReports"
).innerText =
todayReports.length;

const reportBody = document.getElementById("reportsTableBody");

if (reportBody) {
reportBody.innerHTML = "";

todayReports.reverse().forEach((report) => {
reportBody.innerHTML += `

<tr>

<td>
${report.houseId}
</td>

<td>
${report.area}
</td>

<td>
${new Date(report.timestamp).toLocaleString()}
</td>

</tr>
`;

});
}

// AREA LEADERBOARD

const areas = {};

Object.keys(houseDatabase).forEach((houseId) => {
const area = houseDatabase[houseId].area;

if (!areas[area]) {
areas[area] = [];
}

areas[area].push({
houseId,
score: scores[houseId] || 100,
});
});

leaderboard.innerHTML = "";

Object.keys(areas).forEach((area) => {
const houses = areas[area];

const avg = Math.round(
houses.reduce((sum, h) => sum + h.score, 0) /

houses.length,

);

leaderboard.innerHTML += `

<div
class="leaderboard-card"
onclick="showAreaDetails('${area}')"
>

<h3>
${area}
</h3>

<p>
Area Score:
${avg}%
</p>

<p>
Total Houses:
${houses.length}
</p>

</div>
`;
});
}

// =======================================
// AREA DETAILS
// =======================================

// function showAreaDetails(areaName) {
// const areaDetails = document.getElementById("areaDetails");

// const collections =
JSON.parse(localStorage.getItem("collections"));

// const scores = JSON.parse(localStorage.getItem("scores"));

// let html = `

//<h2>
// ${areaName}
//</h2>

//<div class="area-house-grid">
// `;

// Object.keys(houseDatabase).forEach((houseId) =>{
// const house = houseDatabase[houseId];

// if (house.area === areaName) {
// const collected = collections.some((c) =>c.houseId ===houseId);

// const score = scores[houseId] || 100;

// html += `

//<div
// class="
// area-house-card
// ${collected ? "collected" : "not-collected"}
// "
//>

//<h3>
// ${houseId}
//</h3>

//<p>
// ${collected ? "✅ Collected" : "❌ Not Collected"}
//</p>

//<p>
// Score:
// ${score}%
//</p>

//</div>
// `;
// }
// });

// html += `</div>`;

// areaDetails.innerHTML = html;
// }

function showAreaDetails(areaName) {

const areaDetails = document.getElementById("areaDetails");

const collections =
JSON.parse(localStorage.getItem("collections"));

const scores = JSON.parse(localStorage.getItem("scores"));

// TODAY DATE

const today = new Date().toDateString();

// ONLY TODAY COLLECTIONS

const todayCollections = collections.filter(
(c) => new Date(c.timestamp).toDateString() === today,
);

let html = `

<h2>
${areaName}
</h2>

<div class="area-house-grid">
`;

let completed = 0;

let total = 0;

Object.keys(houseDatabase).forEach((houseId) => {
const house = houseDatabase[houseId];

if (house.area === areaName) {
total++;

const collected = todayCollections.some((c) => c.houseId

=== houseId);

if (collected) {
completed++;
}

const score = scores[houseId] || 100;

html += `

<div
class="
area-house-card
${collected ? "collected" : "not-collected"}
"
>

<h3>
${houseId}
</h3>

<p>
${collected ? "✅ Collected Today" : "❌ Pending Today"}
</p>

<p>
Score:
${score}%
</p>

</div>
`;
}
});

// PROGRESS

const progress = Math.round((completed / total) * 100);

html += `

</div>

<div class="form-card">

<h3>
📈 Today's Collection Progress
</h3>

<div class="score-bar">

<div
class="score-progress"

style="width:${progress}%"
>

</div>

</div>

<p style="margin-top:10px;">

${completed} / ${total}
houses collected today

</p>

</div>
`;

areaDetails.innerHTML = html;
}

// =======================================
// EVENTS
// =======================================
// =======================================
// SMART NOTIFICATIONS
// =======================================

function showNotification(message) {
const box = document.getElementById("notificationBox");

if (!box) return;

box.innerText = message;

box.classList.remove("hidden");

setTimeout(() => {
box.classList.add("hidden");
}, 3000);
}

// =======================================
// CHART TOGGLE
// =======================================

// function toggleChart(){

// const container =
// document.getElementById(
// "chartContainer"
// );

// container.classList.toggle(
// "hidden"
// );

// if(
// !container.classList.contains(
// "hidden"
// )
// ){

// loadWasteChart();
// }
// }
function toggleChart() {
const container = document.getElementById("chartContainer");

if (container.style.display === "block") {
container.style.display = "none";
} else {
container.style.display = "block";

setTimeout(() => {
loadWasteChart();
}, 100);
}
}
let wasteChartInstance = null;

function loadWasteChart() {
const canvas = document.getElementById("wasteChart");

if (!canvas) return;

if (wasteChartInstance) {
wasteChartInstance.destroy();
}

const collections =

JSON.parse(localStorage.getItem("collections"));

const wet = collections.filter((c) => c.wasteType ===
"wet").length;

const dry = collections.filter((c) => c.wasteType ===
"dry").length;

const segregated = collections.filter(
(c) => c.wasteType === "segregated"
,

).length;

const mixed = collections.filter((c) => c.wasteType ===
"mixed").length;

wasteChartInstance = new Chart(canvas, {
type: "pie"
,

data: {
labels: ["Wet"
,
"Dry"
,
"Segregated"
,
"Mixed"],

datasets: [
{
data: [wet, dry, segregated, mixed],
},
],
},
});
}
// =======================================
// ANALYTICS DASHBOARD
// =======================================

function loadAnalytics() {
const chart = document.getElementById("wasteChart");

if (!chart) return;

const collections =
JSON.parse(localStorage.getItem("collections"));

const scores = JSON.parse(localStorage.getItem("scores"));

// TODAY FILTER

const today = new Date().toDateString();

const todayCollections = collections.filter(
(c) => new Date(c.timestamp).toDateString() === today,
);

// TODAY COLLECTION CARD

document.getElementById("todayCollection").innerText =
todayCollections.length + " / " +
Object.keys(houseDatabase).length;

// WASTE COUNTS

const wet = collections.filter((c) => c.wasteType ===
"wet").length;

const dry = collections.filter((c) => c.wasteType ===
"dry").length;

const segregated = collections.filter(
(c) => c.wasteType === "segregated"
,

).length;

const mixed = collections.filter((c) => c.wasteType ===
"mixed").length;

// PIE CHART

new Chart(chart, {
type: "pie"
,

data: {
labels: ["Wet"
,
"Dry"
,
"Segregated"
,
"Mixed"],

datasets: [
{
data: [wet, dry, segregated, mixed],
},
],
},
});

// CARBON

const carbon = segregated * 2;

document.getElementById("analyticsCarbon").innerText = carbon +
" KG";

document.getElementById("carbonText").innerText = carbon + " KGSaved";

document.getElementById("treeText").innerText =
Math.round(carbon / 7) + " Trees";

// SEGREGATION RATE

const segregationRate = collections.length
? Math.round((segregated / collections.length) * 100)
: 0;

document.getElementById("segregationRate").innerText =
segregationRate + "%";

// AREA ANALYSIS

const areas = {};

Object.keys(houseDatabase).forEach((houseId) => {
const area = houseDatabase[houseId].area;

if (!areas[area]) {
areas[area] = [];
}

areas[area].push(scores[houseId] || 100);
});

let bestArea = "";
let bestScore = 0;

let criticalArea = "";
let criticalScore = 999;

const table = document.getElementById("analyticsAreaTable");

const progressContainer =
document.getElementById(
"collectionProgressContainer"

);

progressContainer.innerHTML = "";

const pendingBox =
document.getElementById(
"pendingAlerts"
);

pendingBox.innerHTML = "";

table.innerHTML = "";

Object.keys(areas).forEach((area) => {
const avg = Math.round(
areas[area].reduce((a, b) => a + b, 0) /

areas[area].length,

);

let status = "🟢 Excellent";

if (avg < 90) {
status = "🟡 Moderate";
}

if (avg < 75) {
status = "🔴 Critical";
}

table.innerHTML += `

<tr>

<td>${area}</td>

<td>${avg}%</td>

<td>${status}</td>

</tr>
`;
// TODAY AREA COLLECTION

const totalHouses =

Object.keys(houseDatabase)
.filter(id =>

houseDatabase[id].area === area
).length;

const completedToday =
todayCollections.filter(c =>

houseDatabase[c.houseId].area
=== area
).length;

const completionRate =
Math.round(
(completedToday/totalHouses)*100
);

// PROGRESS BAR

progressContainer.innerHTML += `

<div style="margin-bottom:25px;">

<h3>
${area}
</h3>

<div class="score-bar">

<div
class="score-progress"
style="width:${completionRate}%"
>

</div>

</div>

<p style="margin-top:8px;">

${completedToday} / ${totalHouses}
houses collected today

</p>

</div>
`;

// PENDING ALERTS

if(completionRate<70){

pendingBox.innerHTML += `

<div class="penalty-card">

🚨 ${area}
collection is delayed today

</div>
`;
}

if (avg > bestScore) {
bestScore = avg;

bestArea = area;
}

if (avg < criticalScore) {
criticalScore = avg;

criticalArea = area;
}
});

document.getElementById("bestArea").innerText = bestArea;

document.getElementById("criticalArea").innerText =
criticalArea;

// SMART INSIGHTS

document.getElementById("smartInsights").innerHTML = `

<div class="mini-stats">

<div class="mini-stat">

<h3>🏆 Best Segregation</h3>

<p>
${bestArea} has highest cleanliness score.
</p>

</div>

<div class="mini-stat">

<h3>🚨 Attention Needed</h3>

<p>
${criticalArea} requires waste monitoring.
</p>

</div>

<div class="mini-stat">

<h3>♻ Segregation Growth</h3>

<p>
Waste segregation efficiency improved.
</p>

</div>

<div class="mini-stat">

<h3>🌍 Smart City Impact</h3>

<p>
AI-assisted monitoring improving cleanliness.
</p>

</div>

</div>
`;
}
// =======================================
// TOGGLE REPORTS
// =======================================

// function toggleReports(){

// const section =
// document.getElementById(
// "reportsSection"
// );

// if(
// section.style.display === "block"
// ){

// section.style.display = "none";
// }

// else{

// section.style.display = "block";
// }
// }
function toggleReports(){

const section =
document.getElementById(
"reportsSection"
);

if(
section.style.display === "block"
){

section.style.display = "none";
}

else{

section.style.display = "block";

section.scrollIntoView({

behavior:"smooth"

});
}
}

document.addEventListener("DOMContentLoaded"

, () =>{
const gpsBtn = document.getElementById("captureGps");

if (gpsBtn) {
gpsBtn.addEventListener("click"

, captureGPS);

}

const upload = document.getElementById("photoUpload");

if (upload) {
upload.addEventListener("change"

, handlePhotoUpload);

}

const form = document.getElementById("collectionForm");

if (form) {
form.addEventListener("submit"

, handleCollectionSubmit);

}
const scannerBtn = document.getElementById("startScanner");

if (scannerBtn) {
scannerBtn.addEventListener("click"

, startQRScanner);

}

loadAdmin();
loadAnalytics();
});
// =======================================
// QR SCANNER
// =======================================

function startQRScanner() {
const qrScanner = new Html5Qrcode("reader");

qrScanner.start(
{ facingMode: "environment" },

{
fps: 10,
qrbox: 250,
},

function (decodedText) {
// SET HOUSE ID
document.getElementById("houseId").value =

decodedText.toUpperCase();

document.getElementById("scanResult").innerHTML =
"✅ House Found : " + decodedText;

qrScanner.stop();
},

function (errorMessage) {
// ignore scan errors
},
);
}