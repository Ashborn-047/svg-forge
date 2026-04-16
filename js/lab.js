/* ====================================================
   SVG FORGE — LAB & DETAIL MODULE
   Handles: Detail page rendering, Live Lab controls,
   Code editor, Walkthrough, Steps, Related, Interactives.
   ==================================================== */

let labState = {};
let currentAnim = null;

/* ====================================================
   DETAIL RENDER
   ==================================================== */
function renderDetail(anim, cat) {
  currentAnim = anim;
  document.getElementById('detailCrumbCat').textContent = cat.label;
  document.getElementById('detailCrumbTitle').textContent = anim.title;
  document.getElementById('detailTitle').textContent = anim.title;
  document.getElementById('detailMeta').innerHTML = `
    <div class="detail-tag" style="color:${cat.color};border-color:${cat.color}40">${anim.tag}</div>
    <span class="diff-badge diff-${anim.difficulty}">${anim.difficulty}</span>
    <span style="font-family:var(--font-mono);font-size:.7rem;color:var(--text3)">${anim.steps.length} steps</span>`;

  labState = { color: anim.labDefault || cat.color };
  (anim.labControls || []).forEach(c => { labState[c.id] = c.default; });

  const layout = document.getElementById('detailLayout');
  layout.innerHTML = `
    <div>
      <div class="steps-wrap" id="stepsWrap"></div>
      ${anim.tip ? `<div class="tip-box"><span class="tip-label">⚡ Pro Tip</span>${anim.tip}</div>` : ''}
      <div class="related-section">
        <div class="related-title">More Animations</div>
        <div class="related-chips" id="relChips"></div>
      </div>
    </div>
    <div>
      <div class="live-lab" id="liveLab">
        <div class="lab-header">
          <div class="lab-title">Live Lab</div>
          <div class="lab-status">live</div>
        </div>
        <div class="lab-tabs">
          <div class="lab-tab active" onclick="switchLabTab('preview',this)">Preview</div>
          <div class="lab-tab" onclick="switchLabTab('controls',this)">Controls</div>
          <div class="lab-tab" onclick="switchLabTab('editor',this)">Code Editor</div>
          <div class="lab-tab" onclick="switchLabTab('walkthrough',this)">Walkthrough</div>
        </div>
        <div class="lab-pane active" id="labPane_preview">
          <div class="lab-preview" id="labPreview">
            <div class="lab-preview-hint" id="labPreviewHint"></div>
          </div>
        </div>
        <div class="lab-pane" id="labPane_controls">
          <div class="lab-controls" id="labControls"></div>
        </div>
        <div class="lab-pane" id="labPane_editor">
          <div class="lab-editor-wrap">
            <div class="lab-editor-toolbar">
              <div class="lab-editor-dot" style="background:#f43f5e"></div>
              <div class="lab-editor-dot" style="background:#f59e0b"></div>
              <div class="lab-editor-dot" style="background:#10b981"></div>
              <div class="lab-editor-lang">SVG / XML</div>
            </div>
            <textarea class="lab-editor" id="labEditorCode" spellcheck="false" placeholder="// Edit the SVG code and click Run to preview..."></textarea>
            <div class="lab-editor-actions">
              <button class="lab-run-btn" onclick="runEditorCode()">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg>
                Run
              </button>
              <button class="lab-copy-btn2" id="editorCopyBtn" onclick="copyEditorCode()">
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg>
                Copy
              </button>
              <div class="lab-editor-status" id="editorStatus">ready</div>
            </div>
          </div>
        </div>
        <div class="lab-pane" id="labPane_walkthrough">
          <div class="lab-walkthrough" id="labWalkthrough"></div>
        </div>
      </div>
    </div>`;

  renderSteps(anim);
  renderLab(anim, cat);
  renderRelated(anim);
  renderWalkthrough(anim);
  setTimeout(() => initInteractives(anim.id, true), 80);
}

/* ====================================================
   LAB TAB SWITCH
   ==================================================== */
function switchLabTab(name, el) {
  document.querySelectorAll('.lab-tab').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.lab-pane').forEach(p => p.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('labPane_' + name).classList.add('active');
}

/* ====================================================
   LAB CONTROLS
   ==================================================== */
function renderLab(anim, cat) {
  updateLabPreview(anim);
  const ctrl = document.getElementById('labControls');
  let html = '';
  (anim.labControls || []).forEach(c => {
    html += `<div class="lab-control">
      <div class="lab-control-label">${c.label} <span id="lv_${c.id}">${c.default}${c.unit}</span></div>
      <input type="range" min="${c.min}" max="${c.max}" step="${c.step}" value="${c.default}"
        oninput="updateLab('${anim.id}','${c.id}',this.value,'${c.unit}')"/>
    </div>`;
  });
  if (anim.labColors) {
    html += `<div class="lab-divider"></div>
    <div class="lab-control-label" style="margin-bottom:.5rem">Color Palette</div>
    <div class="lab-color-row">${anim.labColors.map(c => `<div class="lab-color-swatch${c === anim.labDefault ? ' active' : ''}" style="background:${c}" onclick="updateLabColor('${anim.id}','${c}',this)" title="${c}"></div>`).join('')}</div>`;
  }
  ctrl.innerHTML = html;

  // Populate editor
  const editor = document.getElementById('labEditorCode');
  if (editor && anim.labCode) editor.value = anim.labCode(labState);
}

function updateLab(animId, key, val, unit) {
  labState[key] = parseFloat(val);
  const lv = document.getElementById('lv_' + key);
  if (lv) lv.textContent = parseFloat(val) + unit;
  let anim = null;
  for (const c of CATEGORIES) { const f = c.animations.find(a => a.id === animId); if (f) { anim = f; break; } }
  if (!anim) return;
  updateLabPreview(anim);
  const editor = document.getElementById('labEditorCode');
  if (editor && anim.labCode) editor.value = anim.labCode(labState);
}

function updateLabColor(animId, color, el) {
  labState.color = color;
  document.querySelectorAll('.lab-color-swatch').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  let anim = null;
  for (const c of CATEGORIES) { const f = c.animations.find(a => a.id === animId); if (f) { anim = f; break; } }
  if (!anim) return;
  updateLabPreview(anim);
  const editor = document.getElementById('labEditorCode');
  if (editor && anim.labCode) editor.value = anim.labCode(labState);
}

function updateLabPreview(anim) {
  const prev = document.getElementById('labPreview');
  if (prev && anim.labSVG) {
    const hint = document.getElementById('labPreviewHint');
    const svgHtml = anim.labSVG(labState);
    if (hint) prev.innerHTML = svgHtml + hint.outerHTML;
    else prev.innerHTML = svgHtml;
  }
  setTimeout(() => initInteractives(anim.id, true), 60);
}

/* ====================================================
   LIVE CODE EDITOR
   ==================================================== */
function runEditorCode() {
  const editor = document.getElementById('labEditorCode');
  const status = document.getElementById('editorStatus');
  const runBtn = document.querySelector('.lab-run-btn');
  const code = editor.value.trim();
  try {
    // Switch to preview tab and inject SVG
    switchLabTab('preview', document.querySelectorAll('.lab-tab')[0]);
    const prev = document.getElementById('labPreview');
    const hint = document.getElementById('labPreviewHint');
    if (code.startsWith('<svg') || code.includes('<animate') || code.includes('<circle') || code.includes('<path') || code.includes('<rect')) {
      let svgCode = code;
      if (!code.startsWith('<svg')) {
        svgCode = `<svg viewBox="0 0 200 120" xmlns="http://www.w3.org/2000/svg">${code}</svg>`;
      }
      prev.innerHTML = svgCode + (hint ? hint.outerHTML : '');
      status.textContent = '✓ rendered'; status.className = 'lab-editor-status ok';
      runBtn.textContent = '✓ Done'; runBtn.className = 'lab-run-btn success';
    } else {
      status.textContent = '! add SVG elements'; status.className = 'lab-editor-status err';
    }
  } catch (e) {
    status.textContent = '! error'; status.className = 'lab-editor-status err';
  }
  setTimeout(() => {
    status.textContent = 'ready'; status.className = 'lab-editor-status';
    runBtn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><path d="M5 3l14 9-14 9V3z"/></svg> Run';
    runBtn.className = 'lab-run-btn';
  }, 3000);
}

function copyEditorCode() {
  const editor = document.getElementById('labEditorCode');
  const btn = document.getElementById('editorCopyBtn');
  navigator.clipboard.writeText(editor.value).then(() => {
    btn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="20 6 9 17 4 12"/></svg> Copied!';
    btn.className = 'lab-copy-btn2 copied';
    setTimeout(() => {
      btn.innerHTML = '<svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 01-2-2V4a2 2 0 012-2h9a2 2 0 012 2v1"/></svg> Copy';
      btn.className = 'lab-copy-btn2';
    }, 2000);
  });
}

/* ====================================================
   WALKTHROUGH TAB
   ==================================================== */
function renderWalkthrough(anim) {
  const wrap = document.getElementById('labWalkthrough');
  if (!wrap) return;
  wrap.innerHTML = anim.steps.map((s, i) => `
    <div class="walk-step${i === 0 ? ' active' : ''}" onclick="activateWalkStep(${i},'${anim.id}')">
      <div class="walk-num">${i + 1}</div>
      <div class="walk-info">
        <div class="walk-title">${s.title}</div>
        <div class="walk-desc">${s.body.replace(/<[^>]+>/g, '').slice(0, 80)}${s.body.length > 80 ? '...' : ''}</div>
      </div>
    </div>`).join('');
}

function activateWalkStep(idx, animId) {
  document.querySelectorAll('.walk-step').forEach((el, i) => el.classList.toggle('active', i === idx));
  // Sync the main steps panel
  const stepEl = document.getElementById(`step_${idx}`);
  if (stepEl) {
    document.querySelectorAll('.step').forEach(s => s.classList.remove('open'));
    stepEl.classList.add('open');
    stepEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  // Also show the step preview in lab if available
  let anim = null;
  for (const c of CATEGORIES) { const f = c.animations.find(a => a.id === animId); if (f) { anim = f; break; } }
  if (anim && anim.steps[idx] && anim.steps[idx].preview) {
    const prev = document.getElementById('labPreview');
    const hint = document.getElementById('labPreviewHint');
    if (prev) {
      prev.innerHTML = anim.steps[idx].preview + (hint ? hint.outerHTML : '');
      switchLabTab('preview', document.querySelectorAll('.lab-tab')[0]);
    }
  }
}

/* ====================================================
   STEPS
   ==================================================== */
function renderSteps(anim) {
  const wrap = document.getElementById('stepsWrap');
  wrap.innerHTML = anim.steps.map((s, i) => `
    <div class="step${i === 0 ? ' open' : ''}" id="step_${i}">
      <div class="step-header" onclick="toggleStep(${i})">
        <div class="step-num">${i + 1}</div>
        <div class="step-title">${s.title}</div>
        <div class="step-chevron">▶</div>
      </div>
      <div class="step-body">
        <p>${s.body}</p>
        ${s.code ? `<div style="position:relative"><pre><code>${escHtml(s.code)}</code></pre><button class="copy-btn" onclick="copyCode(this,'${btoa(encodeURIComponent(s.code))}')">copy</button></div>` : ''}
        ${s.preview ? `<div class="step-mini-preview">${s.preview}</div>` : ''}
      </div>
    </div>`).join('');
}

function toggleStep(i) {
  document.getElementById(`step_${i}`).classList.toggle('open');
}

/* ====================================================
   RELATED
   ==================================================== */
function renderRelated(anim) {
  const chips = document.getElementById('relChips');
  const all = getAllAnims();
  chips.innerHTML = all.filter(a => a.id !== anim.id).slice(0, 12).map(a => `<div class="related-chip" onclick="goDetail('${a.id}')">${a.title}</div>`).join('');
}

/* ====================================================
   INTERACTIVE LOGIC
   ==================================================== */
function initInteractives(id, isLab = false) {
  if (id === 'icon-morph') {
    const selector = isLab ? '#labPreview #iconMorphSVG' : '#iconMorphSVG';
    const svg = document.querySelector(selector);
    if (!svg) return;
    let open = false;
    svg.onclick = null;
    const hint = document.getElementById('labPreviewHint');
    if (hint) hint.textContent = 'click the icon to toggle';
    svg.addEventListener('click', () => {
      open = !open;
      const l1 = svg.querySelector('#im1'), l2 = svg.querySelector('#im2'), l3 = svg.querySelector('#im3');
      if (l1 && l2 && l3) {
        if (open) {
          l1.setAttribute('transform', 'rotate(45,0,0) translate(0,16)');
          l2.setAttribute('opacity', '0');
          l3.setAttribute('transform', 'rotate(-45,0,0) translate(0,-16)');
        } else {
          l1.setAttribute('transform', ''); l2.setAttribute('opacity', '1'); l3.setAttribute('transform', '');
        }
      }
    });
  }
  if (id === 'text-scramble') {
    const sel = isLab ? '#scrambleLabTxt' : '#scrambleTxt';
    const el = document.querySelector(sel);
    if (!el || el._scrambleInit) return;
    el._scrambleInit = true;
    const chars = 'ABCDEFabcdef0123456789!@#$%';
    const targets = ['DECODING...', 'SCANNING...', 'LOADED! ✓'];
    let ti = 0;
    function scramble(target, speed = 40) {
      let iter = 0;
      if (el._iv) clearInterval(el._iv);
      el._iv = setInterval(() => {
        el.textContent = target.split('').map((c, i) => i < iter ? c : chars[Math.floor(Math.random() * chars.length)]).join('');
        if (iter >= target.length) { clearInterval(el._iv); el._iv = null; }
        iter += 0.35;
      }, speed);
    }
    scramble(targets[0]);
    if (el._loopIv) clearInterval(el._loopIv);
    el._loopIv = setInterval(() => { ti = (ti + 1) % targets.length; scramble(targets[ti], labState.speed || 40); }, 3000);
  }
}
