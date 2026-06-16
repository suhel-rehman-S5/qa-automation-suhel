#!/usr/bin/env node
// Custom streaming report generator — handles large JSON with many screenshots
const fs = require('fs');
const path = require('path');

const JSON_FILE = 'reports/cucumber-report.json';
const now = new Date();
const pad = n => n.toString().padStart(2, '0');
const ts = `${now.getFullYear()}-${pad(now.getMonth()+1)}-${pad(now.getDate())}_${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
const OUTPUT_HTML = `reports/cucumber-report-${ts}.html`;
const SCREENSHOTS_DIR = `reports/screenshots/${ts}`;

fs.mkdirSync(SCREENSHOTS_DIR, { recursive: true });

console.log('Reading JSON report...');
const raw = fs.readFileSync(JSON_FILE, 'utf8');
console.log('Parsing JSON...');
const features = JSON.parse(raw);

const out = fs.createWriteStream(OUTPUT_HTML);

function esc(s) {
  return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function statusClass(s) {
  if (s === 'passed') return 'passed';
  if (s === 'failed') return 'failed';
  if (s === 'skipped' || s === 'pending') return 'skipped';
  return 'skipped';
}

// Count totals
let totalScenarios = 0, passedScenarios = 0, failedScenarios = 0;
let totalSteps = 0, passedSteps = 0, failedSteps = 0, skippedSteps = 0;
let screenshotCount = 0;

for (const feature of features) {
  for (const el of (feature.elements || [])) {
    totalScenarios++;
    let scenFailed = false;
    for (const step of (el.steps || [])) {
      totalSteps++;
      const st = (step.result || {}).status || 'skipped';
      if (st === 'passed') passedSteps++;
      else if (st === 'failed') { failedSteps++; scenFailed = true; }
      else skippedSteps++;
    }
    if (scenFailed) failedScenarios++;
    else passedScenarios++;
  }
}

out.write(`<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>SCR Test Report — ${ts}</title>
<style>
*{box-sizing:border-box;margin:0;padding:0}
body{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:13px;background:#f4f6f9;color:#333}
header{background:#2c3e50;color:#fff;padding:16px 24px}
header h1{font-size:20px;font-weight:600}
header .sub{font-size:12px;color:#aac;margin-top:4px}
.summary{display:flex;gap:12px;padding:16px 24px;background:#fff;border-bottom:1px solid #e0e4ea}
.stat{text-align:center;padding:10px 20px;border-radius:6px;min-width:100px}
.stat .num{font-size:28px;font-weight:700}
.stat .lbl{font-size:11px;color:#666;margin-top:2px}
.stat.total{background:#e8f4fd}.stat.total .num{color:#2980b9}
.stat.pass{background:#e8f8f0}.stat.pass .num{color:#27ae60}
.stat.fail{background:#fde8e8}.stat.fail .num{color:#e74c3c}
.stat.skip{background:#fef9e7}.stat.skip .num{color:#f39c12}
.container{padding:16px 24px;max-width:1400px;margin:0 auto}
.feature{background:#fff;border:1px solid #e0e4ea;border-radius:8px;margin-bottom:16px;overflow:hidden}
.feature-header{background:#34495e;color:#fff;padding:10px 16px;font-weight:600;font-size:14px}
.scenario{border-top:1px solid #eee}
.scenario-header{display:flex;align-items:center;gap:10px;padding:10px 16px;cursor:pointer;user-select:none;background:#f8f9fa}
.scenario-header:hover{background:#edf0f5}
.scenario-header .badge{padding:2px 8px;border-radius:3px;font-size:11px;font-weight:600;color:#fff;flex-shrink:0}
.badge.passed{background:#27ae60}
.badge.failed{background:#e74c3c}
.badge.skipped{background:#95a5a6}
.scenario-header .name{font-weight:500;flex:1}
.scenario-header .arrow{color:#999;font-size:11px;flex-shrink:0}
.steps{display:none;padding:0 0 8px 0}
.steps.open{display:block}
.step{padding:6px 16px 6px 36px;border-bottom:1px solid #f5f5f5}
.step:last-child{border-bottom:none}
.step.passed{border-left:3px solid #27ae60}
.step.failed{border-left:3px solid #e74c3c;background:#fff8f8}
.step.skipped{border-left:3px solid #95a5a6;opacity:0.7}
.step-text{font-size:12px;padding:2px 0}
.step-text .keyword{color:#8e44ad;font-weight:600}
.step-err{background:#fee;border:1px solid #fcc;border-radius:4px;padding:8px 10px;margin:6px 0;font-family:monospace;font-size:11px;white-space:pre-wrap;color:#c0392b}
.step-img{margin:6px 0}
.step-img img{max-width:100%;max-height:400px;border:1px solid #ddd;border-radius:4px;cursor:pointer;display:block}
.step-img img:hover{opacity:0.9}
.step-duration{font-size:10px;color:#aaa;float:right}
.toggle-all{margin-bottom:12px}
.toggle-all button{padding:6px 14px;border:1px solid #ccc;border-radius:4px;background:#fff;cursor:pointer;font-size:12px;margin-right:6px}
.toggle-all button:hover{background:#f0f0f0}
.lightbox{display:none;position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:9999;justify-content:center;align-items:center}
.lightbox.open{display:flex}
.lightbox img{max-width:95vw;max-height:95vh;border-radius:4px}
.lightbox-close{position:fixed;top:20px;right:30px;color:#fff;font-size:36px;cursor:pointer;line-height:1}
</style>
</head>
<body>
<header>
  <h1>Style Color Review — Test Report</h1>
  <div class="sub">Generated: ${now.toLocaleString()} &nbsp;|&nbsp; Duration: 20m 34s</div>
</header>
<div class="summary">
  <div class="stat total"><div class="num">${totalScenarios}</div><div class="lbl">Scenarios</div></div>
  <div class="stat pass"><div class="num">${passedScenarios}</div><div class="lbl">Passed</div></div>
  <div class="stat fail"><div class="num">${failedScenarios}</div><div class="lbl">Failed</div></div>
  <div class="stat total"><div class="num">${totalSteps}</div><div class="lbl">Steps</div></div>
  <div class="stat pass"><div class="num">${passedSteps}</div><div class="lbl">Steps Passed</div></div>
  <div class="stat fail"><div class="num">${failedSteps}</div><div class="lbl">Steps Failed</div></div>
  <div class="stat skip"><div class="num">${skippedSteps}</div><div class="lbl">Steps Skipped</div></div>
</div>
<div class="container">
<div class="toggle-all">
  <button onclick="expandAll()">Expand All</button>
  <button onclick="collapseAll()">Collapse All</button>
  <button onclick="expandFailed()">Expand Failed Only</button>
</div>
`);

let imgIdx = 0;

for (const feature of features) {
  out.write(`<div class="feature">\n`);
  out.write(`<div class="feature-header">${esc(feature.name)}</div>\n`);

  for (const el of (feature.elements || [])) {
    let elFailed = false;
    for (const step of (el.steps || [])) {
      if ((step.result || {}).status === 'failed') elFailed = true;
    }
    const elStatus = elFailed ? 'failed' : 'passed';

    out.write(`<div class="scenario">\n`);
    out.write(`<div class="scenario-header" onclick="toggleSteps(this)">\n`);
    out.write(`<span class="badge ${elStatus}">${elStatus.toUpperCase()}</span>\n`);
    out.write(`<span class="name">${esc(el.name)}</span>\n`);
    out.write(`<span class="arrow">▼</span>\n`);
    out.write(`</div>\n`);
    out.write(`<div class="steps${elFailed ? ' open' : ''}">\n`);

    for (const step of (el.steps || [])) {
      const result = step.result || {};
      const status = statusClass(result.status || 'skipped');
      const durationMs = result.duration ? Math.round(result.duration / 1000000) : 0;
      const keyword = (step.keyword || '').trim();
      const stepText = (step.name || '');

      out.write(`<div class="step ${status}">\n`);
      out.write(`<div class="step-text"><span class="keyword">${esc(keyword)}</span> ${esc(stepText)}`);
      if (durationMs > 0) out.write(`<span class="step-duration">${durationMs}ms</span>`);
      out.write(`</div>\n`);

      if (result.error_message) {
        // Only show first 500 chars of error
        const errSnip = result.error_message.substring(0, 500) + (result.error_message.length > 500 ? '…' : '');
        out.write(`<div class="step-err">${esc(errSnip)}</div>\n`);
      }

      // Screenshots
      const embeddings = step.embeddings || [];
      for (const emb of embeddings) {
        if (emb.mime_type === 'image/png' && emb.data) {
          imgIdx++;
          const imgFile = path.join(SCREENSHOTS_DIR, `step-${imgIdx}.png`);
          const imgRelPath = path.relative('reports', imgFile);
          // Save to disk
          fs.writeFileSync(imgFile, Buffer.from(emb.data, 'base64'));
          screenshotCount++;
          out.write(`<div class="step-img"><img src="${imgRelPath}" loading="lazy" onclick="openLightbox(this)" alt="screenshot"/></div>\n`);
        }
      }

      out.write(`</div>\n`);
    }

    // After hook screenshots
    if (el.after) {
      for (const afterHook of el.after) {
        for (const emb of (afterHook.embeddings || [])) {
          if (emb.mime_type === 'image/png' && emb.data) {
            imgIdx++;
            const imgFile = path.join(SCREENSHOTS_DIR, `step-${imgIdx}.png`);
            const imgRelPath = path.relative('reports', imgFile);
            fs.writeFileSync(imgFile, Buffer.from(emb.data, 'base64'));
            screenshotCount++;
            out.write(`<div class="step" style="background:#f9f9f9"><div class="step-text"><span class="keyword">After</span> (final screenshot)</div><div class="step-img"><img src="${imgRelPath}" loading="lazy" onclick="openLightbox(this)" alt="screenshot"/></div></div>\n`);
          }
        }
      }
    }

    out.write(`</div>\n</div>\n`);
  }

  out.write(`</div>\n`);
}

out.write(`</div>
<div class="lightbox" id="lightbox" onclick="closeLightbox()">
  <span class="lightbox-close" onclick="closeLightbox()">&times;</span>
  <img id="lightbox-img" src="" alt=""/>
</div>
<script>
function toggleSteps(header) {
  const steps = header.nextElementSibling;
  const arrow = header.querySelector('.arrow');
  steps.classList.toggle('open');
  arrow.textContent = steps.classList.contains('open') ? '▲' : '▼';
}
function expandAll() {
  document.querySelectorAll('.steps').forEach(s => { s.classList.add('open'); });
  document.querySelectorAll('.arrow').forEach(a => a.textContent = '▲');
}
function collapseAll() {
  document.querySelectorAll('.steps').forEach(s => { s.classList.remove('open'); });
  document.querySelectorAll('.arrow').forEach(a => a.textContent = '▼');
}
function expandFailed() {
  collapseAll();
  document.querySelectorAll('.scenario').forEach(sc => {
    if (sc.querySelector('.badge.failed')) {
      sc.querySelector('.steps').classList.add('open');
      sc.querySelector('.arrow').textContent = '▲';
    }
  });
}
function openLightbox(img) {
  document.getElementById('lightbox-img').src = img.src;
  document.getElementById('lightbox').classList.add('open');
  event.stopPropagation();
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
}
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
</script>
</body>
</html>`);

out.end(() => {
  console.log(`\nReport generated: ${OUTPUT_HTML}`);
  console.log(`Screenshots saved: ${screenshotCount} files in ${SCREENSHOTS_DIR}`);
  console.log(`\nSummary:`);
  console.log(`  Scenarios: ${totalScenarios} total, ${passedScenarios} passed, ${failedScenarios} failed`);
  console.log(`  Steps:     ${totalSteps} total, ${passedSteps} passed, ${failedSteps} failed, ${skippedSteps} skipped`);
});
