
let DATASET = null;

async function loadDataset() {
  const statusEl = document.getElementById("status");
  const generateBtn = document.getElementById("generateBtn");
  const downloadBtn = document.getElementById("downloadBtn");

  try {
    const res = await fetch("dataset.json");
    if (!res.ok) throw new Error("Failed to load dataset.json");
    DATASET = await res.json();
    statusEl.textContent = "✅ Ready to generate";
    generateBtn.disabled = false;
    downloadBtn.disabled = false;
  } catch (err) {
    console.error(err);
    statusEl.textContent = "❌ Failed to load dataset.json";
  }
}

function weightedDomainChoice(domains) {
  const entries = Object.entries(domains);
  const total = entries.reduce((sum, [, weight]) => sum + weight, 0);
  let r = Math.random() * total;
  for (const [domain, weight] of entries) {
    if (r < weight) return domain;
    r -= weight;
  }
  return entries[0][0];
}

function randomItem(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function generateOneEmail() {
  const gender = Math.random() < 0.5 ? "male" : "female";
  const first = gender === "male"
    ? randomItem(DATASET.male_first_names)
    : randomItem(DATASET.female_first_names);

  const last = randomItem(DATASET.surnames);
  const domain = weightedDomainChoice(DATASET.domains);

  // 70%: name-only formats, 30%: number formats
  let pattern;
  if (Math.random() < 0.7) {
    pattern = randomItem(DATASET.name_formats);
  } else {
    pattern = randomItem(DATASET.number_formats);
  }

  const rand2 = Math.floor(Math.random() * 90) + 10; // 10–99

  let username = pattern
    .replace(/{first}/g, first.toLowerCase())
    .replace(/{last}/g, last.toLowerCase())
    .replace(/{f}/g, first[0].toLowerCase())
    .replace(/{l}/g, last[0].toLowerCase())
    .replace(/{rand2}/g, String(rand2));

  return `${username}@${domain}`;
}

function generateEmails(count) {
  const emails = [];
  for (let i = 0; i < count; i++) {
    emails.push(generateOneEmail());
  }
  return emails;
}

function onGenerateClick() {
  const countEl = document.getElementById("count");
  const outputEl = document.getElementById("output");
  let count = parseInt(countEl.value, 10);
  if (isNaN(count) || count < 1) count = 10;
  if (count > 5000) count = 5000;

  const emails = generateEmails(count);
  outputEl.value = emails.join("\n");
}

function onDownloadClick() {
  const outputEl = document.getElementById("output");
  const text = outputEl.value.trim();
  if (!text) {
    alert("Please generate some emails first.");
    return;
  }

  const blob = new Blob([text + "\n"], { type: "text/plain" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "emails.txt";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

window.addEventListener("DOMContentLoaded", () => {
  document.getElementById("generateBtn").addEventListener("click", onGenerateClick);
  document.getElementById("downloadBtn").addEventListener("click", onDownloadClick);
  loadDataset();
});
