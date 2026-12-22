"use strict";
const API = "http://localhost:8080/api";
let patients = [];
let screenings = [];
const $ = (id) => document.getElementById(id);
const showToast = (message) => { const el = $("toast"); el.textContent = message; el.classList.remove("hidden"); window.setTimeout(() => el.classList.add("hidden"), 2600); };
const escapeHtml = (value) => value.replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
function go(page) {
    document.querySelectorAll(".page").forEach(p => p.classList.add("hidden"));
    $(`${page}Page`).classList.remove("hidden");
    document.querySelectorAll(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));
    $("pageTitle").textContent = { dashboard: "Dashboard", register: "Patient Registration", screening: "Screening Form", reports: "Summary Reports" }[page] ?? "Dashboard";
    if (page === "screening")
        fillPatientSelect();
    if (page === "reports")
        fillReportSelect();
}
async function loadData() {
    try {
        const [p, s] = await Promise.all([fetch(`${API}/patients`), fetch(`${API}/screenings`)]);
        if (!p.ok || !s.ok)
            throw new Error("Backend unavailable");
        patients = await p.json();
        screenings = await s.json();
    }
    catch {
        patients = JSON.parse(localStorage.getItem("demoPatients") || "[]");
        screenings = JSON.parse(localStorage.getItem("demoScreenings") || "[]");
        showToast("Backend not connected. Using browser demo storage.");
    }
    renderDashboard();
}
function saveLocal() { localStorage.setItem("demoPatients", JSON.stringify(patients)); localStorage.setItem("demoScreenings", JSON.stringify(screenings)); }
function renderDashboard() {
    $("totalCount").textContent = String(patients.length);
    $("routineCount").textContent = String(screenings.filter(s => s.priority === "Routine").length);
    $("soonCount").textContent = String(screenings.filter(s => s.priority === "Review Soon").length);
    $("urgentCount").textContent = String(screenings.filter(s => s.priority === "Urgent Review").length);
    const query = $("searchInput").value.toLowerCase();
    const rows = patients.filter(p => p.name.toLowerCase().includes(query)).map(p => {
        const s = screenings.filter(x => x.patientId === p.id).slice(-1)[0];
        const priority = s?.priority ?? "Not screened";
        const cls = priority.replace(" ", "-");
        return `<tr><td>${escapeHtml(p.id)}</td><td><b>${escapeHtml(p.name)}</b></td><td>${p.age}</td><td>${new Date(p.createdAt).toLocaleDateString()}</td><td>${s ? `<span class="priority ${cls}">${priority}</span>` : "—"}</td><td>${s ? escapeHtml(s.status) : "Registration only"}</td></tr>`;
    }).join("");
    $("patientRows").innerHTML = rows;
    $("emptyState").classList.toggle("hidden", patients.length > 0 && rows.length > 0);
}
function fillPatientSelect() {
    $("patientSelect").innerHTML = '<option value="">Select patient</option>' + patients.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.name)} (${p.age})</option>`).join("");
}
function fillReportSelect() {
    $("reportSelect").innerHTML = '<option value="">Select case</option>' + screenings.map(s => { const p = patients.find(x => x.id === s.patientId); return `<option value="${escapeHtml(s.id)}">${escapeHtml(s.id)} – ${escapeHtml(p?.name ?? "Unknown")}</option>`; }).join("");
}
function priorityFor(symptoms, duration, history) {
    // Transparent illustrative workflow flags only; NOT a medical risk score.
    const text = (symptoms + " " + history).toLowerCase();
    if (text.includes("emergency") || text.includes("severe") || text.includes("urgent"))
        return "Urgent Review";
    if (duration === "More than 3 months" || duration === "1–3 months")
        return "Review Soon";
    return "Routine";
}
async function postJson(path, data) {
    try {
        const r = await fetch(`${API}${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
        if (!r.ok)
            throw new Error();
        return await r.json();
    }
    catch {
        return null;
    }
}
$("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    $("loginView").classList.add("hidden");
    $("appView").classList.remove("hidden");
    await loadData();
});
$("logoutBtn").addEventListener("click", () => { $("appView").classList.add("hidden"); $("loginView").classList.remove("hidden"); });
document.querySelectorAll("[data-page]").forEach(b => b.addEventListener("click", () => go(b.dataset.page ?? "dashboard")));
document.querySelectorAll("[data-go]").forEach(b => b.addEventListener("click", () => go(b.dataset.go ?? "dashboard")));
$("searchInput").addEventListener("input", renderDashboard);
$("patientForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const patient = { name: $("patientName").value.trim(), age: Number($("age").value), sex: $("sex").value, contact: $("contact").value.trim(), consent: $("consent").checked };
    if (!patient.name || patient.age < 1 || patient.age > 120 || !patient.consent) {
        showToast("Please check the required fields.");
        return;
    }
    const saved = await postJson("/patients", patient);
    const record = saved ?? { ...patient, id: `DEMO-${Date.now()}`, createdAt: new Date().toISOString() };
    patients.push(record);
    saveLocal();
    $("patientForm").reset();
    renderDashboard();
    showToast("Demo patient saved.");
    go("screening");
});
$("screeningForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const patientId = $("patientSelect").value;
    const symptoms = $("symptoms").value.trim();
    const duration = $("duration").value;
    if (!patientId || !symptoms || !duration) {
        showToast("Complete the required screening fields.");
        return;
    }
    const screening = { patientId, symptoms, duration, history: $("history").value.trim(), observations: $("observations").value.trim() };
    const priority = priorityFor(screening.symptoms, screening.duration, screening.history);
    const saved = await postJson("/screenings", screening);
    const record = saved ?? { ...screening, id: `CASE-${Date.now()}`, priority, status: "Submitted for review", submittedAt: new Date().toISOString() };
    screenings.push(record);
    saveLocal();
    $("screeningForm").reset();
    renderDashboard();
    showToast("Screening submitted for review.");
    go("reports");
    fillReportSelect();
    $("reportSelect").value = record.id;
    renderReport(record.id);
});
$("reportSelect").addEventListener("change", e => renderReport(e.target.value));
function renderReport(id) {
    const s = screenings.find(x => x.id === id);
    if (!s) {
        $("reportContent").innerHTML = '<p class="empty">No case selected.</p>';
        $("printBtn").classList.add("hidden");
        return;
    }
    const p = patients.find(x => x.id === s.patientId);
    const item = (label, value) => `<div class="report-item"><b>${label}</b>${escapeHtml(value || "Not provided")}</div>`;
    $("reportContent").innerHTML = `<h2>Patient Screening Summary</h2><p class="muted">Case ID: ${escapeHtml(s.id)} · ${new Date(s.submittedAt).toLocaleString()}</p><div class="report-grid">${item("Patient name", p?.name ?? "Unknown")}${item("Age", String(p?.age ?? ""))}${item("Sex", p?.sex ?? "")}${item("Symptoms", s.symptoms)}${item("Duration", s.duration)}${item("Relevant history", s.history)}${item("Observations", s.observations)}${item("Workflow priority", s.priority)}</div><p class="disclaimer"><b>Medical disclaimer:</b> This is an educational screening workflow summary, not a diagnosis or cancer probability assessment. It does not recommend treatment or replace clinical judgement. An authorised clinician must make all medical decisions.</p>`;
    $("printBtn").classList.remove("hidden");
}
$("printBtn").addEventListener("click", () => window.print());
document.addEventListener("DOMContentLoaded", () => go("dashboard"));
