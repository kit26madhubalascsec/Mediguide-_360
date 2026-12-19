const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];
const toast = (message) => {
  const el = $("#toast"); el.textContent = message; el.classList.add("show");
  clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
};
$$("[data-go]").forEach(button => button.addEventListener("click", () => {
  const target = document.getElementById(button.dataset.go);
  if (target) target.scrollIntoView({behavior:"smooth"});
}));
$("#menuToggle").addEventListener("click", () => $("#mainNav").classList.toggle("open"));
$$("nav a").forEach(link => link.addEventListener("click", () => $("#mainNav").classList.remove("open")));

const dateInput = $("#appointmentDate");
const today = new Date(); dateInput.min = today.toISOString().slice(0,10); dateInput.value = dateInput.min;
$("#bookingForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const hospital = $("#hospitalSelect").value, dept = $("#departmentSelect").value;
  const doctor = $("#doctorSelect").value, time = $("#timeSelect").value;
  $("#tokenHospital").textContent = hospital;
  $("#tokenDetails").textContent = `${dept} · ${doctor} · ${time}`;
  $("#tokenNumber").textContent = "A-" + (Math.floor(Math.random()*80)+10);
  toast("Demo appointment token generated. No real booking was made.");
  $("#tokenCard").scrollIntoView({behavior:"smooth",block:"center"});
});

$("#addFamily").addEventListener("click", () => {
  const name = prompt("Enter a sample family member name:");
  if (!name || !name.trim()) return;
  const card = document.createElement("article"); card.className = "family-card";
  const avatar = document.createElement("div"); avatar.className = "avatar small"; avatar.textContent = name.trim().slice(0,2).toUpperCase();
  const details = document.createElement("div"); const bold = document.createElement("b"); bold.textContent = name.trim();
  const small = document.createElement("small"); small.textContent = "Added in this browser demo";
  details.append(bold,small); const arrow = document.createElement("span"); arrow.textContent = "›";
  card.append(avatar,details,arrow); $("#familyList").append(card);
  $("#familyMessage").textContent = "This sample profile exists only until the page is refreshed.";
});

const reportInfo = {
  "X-Ray": ["Chest X-Ray","12 Apr 2025","No abnormality detected. (Sample text)"],
  "MRI": ["MRI Scan","18 Apr 2025","Sample MRI report summary. Consult a qualified doctor for interpretation."],
  "CT": ["CT Scan","22 Apr 2025","Sample CT report summary. Consult a qualified doctor for interpretation."],
  "Lab": ["Blood Test","25 Apr 2025","Sample lab report entry. Values are not provided in this demo."]
};
$$("[data-report]").forEach(tab => tab.addEventListener("click", () => {
  $$(".tab").forEach(item => item.classList.remove("active")); tab.classList.add("active");
  const info = reportInfo[tab.dataset.report]; $("#reportTitle").textContent = info[0];
  $("#reportDate").textContent = info[1]; $("#reportNote").textContent = info[2];
}));
$("#shareReport").addEventListener("click", () => {
  $("#shareMessage").textContent = "Demo summary ready. No medical information was sent.";
  toast("Sharing is disabled in this prototype.");
});

$("#sendVoice").addEventListener("click", () => {
  const input = $("#voiceInput"), value = input.value.trim(); if (!value) return;
  const user = document.createElement("div"); user.className = "user-message"; user.textContent = value;
  $("#chatWindow").append(user);
  const reply = document.createElement("div"); reply.className = "bot-message";
  reply.textContent = /ent|ear|nose|throat/i.test(value) ? "The demo suggests the ENT department. Use OPD Booking to create a sample token." : "Thanks! This is a demo assistant. Please use the OPD Booking section to explore appointment options.";
  $("#chatWindow").append(reply); input.value = "";
  $("#chatWindow").scrollTop = $("#chatWindow").scrollHeight;
});
$("#voiceInput").addEventListener("keydown", event => { if(event.key==="Enter") $("#sendVoice").click(); });

function filterHospitals(){
  const facility = $("#facilityFilter").value, scheme = $("#schemeFilter").value;
  $$(".hospital-card").forEach(card => {
    const hasFacility = facility === "all" || card.dataset.facilities.split(",").includes(facility);
    const hasScheme = scheme === "all" || card.dataset.scheme === scheme;
    card.hidden = !(hasFacility && hasScheme);
  });
}
$("#facilityFilter").addEventListener("change",filterHospitals);
$("#schemeFilter").addEventListener("change",filterHospitals);
$$(".hospital-detail").forEach(button => button.addEventListener("click", () => {
  const card = button.closest(".hospital-card");
  toast(`${button.dataset.name}: ${card.dataset.facilities.replaceAll(",",", ")} (sample facilities)`);
}));
