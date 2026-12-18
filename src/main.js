import {
  profile,
  approachStages,
  capabilityGroups,
  education,
  experiences,
  projects,
} from "./data/content.js";
import { icon } from "./js/icons.js";

const toneChipClass = {
  accent: "chip-accent",
  sand: "chip-sand",
  steel: "chip-steel",
};

const toneTextClass = {
  accent: "text-accent",
  sand: "text-sand",
  steel: "text-steel",
};

const toneDotClass = {
  accent: "bg-accent",
  sand: "bg-sand",
  steel: "bg-steel",
};

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function wait(ms) {
  return new Promise((resolve) => window.setTimeout(resolve, ms));
}

/* ─── Hydrate basic profile strings ─── */
function renderProfileBasics() {
  const brand = document.getElementById("brand-name");
  const heroStatus = document.getElementById("hero-status");
  const heroSummary = document.getElementById("hero-summary");
  const bio = document.getElementById("about-bio");
  const year = document.getElementById("current-year");
  const contactForm = document.getElementById("contact-form");

  if (brand) brand.textContent = profile.brand;
  if (heroStatus) heroStatus.textContent = profile.status;
  if (heroSummary) heroSummary.textContent = profile.heroSummary;
  if (bio) bio.textContent = profile.bio;
  if (year) year.textContent = String(new Date().getFullYear());
  if (contactForm) contactForm.action = profile.formEndpoint;

  const socials = document.getElementById("footer-socials");
  if (socials) {
    socials.innerHTML = profile.socials
      .map(
        (s) => `
        <a
          href="${escapeHtml(s.href)}"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="${escapeHtml(s.label)}"
          class="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-surface text-ink-soft transition-colors hover:border-accent-border hover:text-accent"
        >
          ${icon(s.icon, "w-4 h-4")}
        </a>`
      )
      .join("");
  }
}

/* ─── Header & mobile menu ─── */
function initNavigation() {
  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");
  const iconOpen = document.getElementById("menu-icon-open");
  const iconClose = document.getElementById("menu-icon-close");

  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle("scrolled", window.scrollY > 12);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const setMenuOpen = (open) => {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute("aria-expanded", String(open));
    mobileNav.classList.toggle("hidden", !open);
    iconOpen?.classList.toggle("hidden", open);
    iconClose?.classList.toggle("hidden", open);
  };

  menuToggle?.addEventListener("click", () => {
    const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  mobileNav?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      menuToggle?.getAttribute("aria-expanded") === "true"
    ) {
      setMenuOpen(false);
      menuToggle.focus();
    }
  });

  // Scroll-spy using document position for reliable active nav tracking
  const sectionIds = [
    "home",
    "about-flow",
    "approach",
    "capabilities",
    "projects",
    "contact",
  ];
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      if (link.getAttribute("href") === `#${id}`) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const updateScrollSpy = () => {
    const scrollMarker = window.scrollY + 180;
    let activeId = "home";
    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (scrollMarker >= top) activeId = id;
    }
    setActiveLink(activeId);
  };

  updateScrollSpy();
  window.addEventListener("scroll", updateScrollSpy, { passive: true });
}

/* ─── Render Education branch ─── */
function renderEducation() {
  const eduList = document.getElementById("education-list");
  if (!eduList) return;

  eduList.innerHTML = education
    .map(
      (item) => `
      <div class="flex-1 rounded-lg border border-line bg-recessed p-4">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <h4 class="text-sm font-semibold text-ink">${escapeHtml(item.institution)}</h4>
          <span class="font-mono text-[10px] text-ink-muted">${escapeHtml(item.period)}</span>
        </div>
        <p class="mt-1 text-xs font-medium text-accent">${escapeHtml(item.degree)}</p>
        <p class="mt-1 text-xs leading-relaxed text-ink-soft">${escapeHtml(item.note)}</p>
      </div>
    `
    )
    .join("");
}

/* ─── Experience Fan-Out Role Nodes + Detail Panel ─── */
function initExperienceRouter() {
  const nodesEl = document.getElementById("experience-nodes");
  const detailEl = document.getElementById("experience-detail");
  if (!nodesEl || !detailEl) return null;

  let selectedIndex = 0;

  const renderDetail = (exp) => {
    detailEl.setAttribute("aria-labelledby", `exp-role-tab-${exp.index}`);
    detailEl.innerHTML = `
      <div class="flex flex-wrap items-start justify-between gap-3 border-b border-line pb-4">
        <div>
          <p class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">
            ${escapeHtml(exp.index)} / ${exp.current ? "Current Role" : "Completed"}
          </p>
          <h4 class="mt-1 text-lg font-semibold text-ink">${escapeHtml(exp.company)}</h4>
          <p class="mt-0.5 text-sm font-medium text-accent">${escapeHtml(exp.role)}</p>
        </div>
        <span class="${exp.current ? "chip-accent" : "chip"} whitespace-nowrap">${escapeHtml(exp.period)}</span>
      </div>

      <ul class="mt-4 grid gap-2.5 text-sm leading-relaxed text-ink-soft md:grid-cols-2">
        ${exp.highlights
          .map(
            (point) => `
            <li class="flex gap-2.5">
              <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent/75" aria-hidden="true"></span>
              <span>${escapeHtml(point)}</span>
            </li>`
          )
          .join("")}
      </ul>

      <div class="mt-5 flex flex-wrap gap-1.5 border-t border-line pt-4">
        ${exp.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}
      </div>
    `;
  };

  const renderConnector = () => `
    <svg class="hidden md:block h-4 w-7 shrink-0 self-center overflow-visible" viewBox="0 0 28 16" aria-hidden="true">
      <line x1="0" y1="8" x2="24" y2="8" class="role-connector-line" />
      <polygon points="22,4.5 28,8 22,11.5" fill="rgba(148,163,184,0.45)" />
    </svg>
  `;

  nodesEl.innerHTML = experiences
    .map(
      (exp, idx) => `
      <div class="flex-1">
        <button
          id="exp-role-tab-${escapeHtml(exp.index)}"
          type="button"
          role="tab"
          aria-selected="${idx === selectedIndex}"
          aria-controls="experience-detail"
          data-role-index="${idx}"
          data-role-state="idle"
          class="exp-role-node h-full"
        >
          <div class="flex w-full items-center justify-between gap-2">
            <span class="font-mono text-[10px] text-ink-muted">${escapeHtml(exp.index)}</span>
            <span class="h-1.5 w-1.5 rounded-full ${exp.current ? "bg-accent" : "bg-ink-muted/70"}" aria-hidden="true"></span>
          </div>
          <p class="mt-2 text-sm font-semibold text-ink">${escapeHtml(exp.company)}</p>
          <p class="mt-0.5 text-xs text-accent">${escapeHtml(exp.role)}</p>
          <p class="mt-auto pt-2 font-mono text-[10px] text-ink-muted">${escapeHtml(exp.period)}</p>
        </button>
      </div>
      ${idx < experiences.length - 1 ? renderConnector() : ""}
    `
    )
    .join("");

  const roleButtons = Array.from(nodesEl.querySelectorAll("[data-role-index]"));

  const selectRole = (idx) => {
    selectedIndex = idx;
    roleButtons.forEach((btn, i) => {
      btn.setAttribute("aria-selected", String(i === idx));
    });
    renderDetail(experiences[idx]);
  };

  roleButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => selectRole(idx));
  });

  renderDetail(experiences[selectedIndex]);

  return {
    selectRole,
    setRoleState(idx, state) {
      if (roleButtons[idx]) roleButtons[idx].dataset.roleState = state;
    },
    setAllRolesState(state) {
      roleButtons.forEach((btn) => {
        btn.dataset.roleState = state;
      });
    },
    count: roleButtons.length,
  };
}

/* ─── Branching Profile Workflow Controller (Fork -> Merge -> Fan-Out -> Output) ─── */
function initProfileWorkflow(expRouter) {
  const stage = document.getElementById("profile-flow-stage");
  const startBtn = document.getElementById("start-workflow-btn");
  const startIcon = document.getElementById("start-workflow-icon");
  const startLabel = document.getElementById("start-workflow-label");
  const autoRunBtn = document.getElementById("autorun-workflow-btn");
  const triggerCardBtn = document.getElementById("trigger-card-btn");
  const resetBtn = document.getElementById("reset-workflow-btn");
  const triggerNode = document.getElementById("trigger-node");
  const triggerStatus = document.getElementById("trigger-status");
  const outputNode = document.getElementById("flow-step-output");
  const outputStatus = document.getElementById("output-status");
  const summary = document.getElementById("workflow-run-summary");
  const gate1 = document.getElementById("hitl-gate-1");
  const gate1Next = document.getElementById("hitl-next-1");
  const gate2 = document.getElementById("hitl-gate-2");
  const gate2Next = document.getElementById("hitl-next-2");

  const aboutNode = document.getElementById("flow-step-about");
  const eduNode = document.getElementById("flow-step-education");
  const expNode = document.getElementById("flow-step-experience");

  const edges = {
    forkAbout: {
      from: document.getElementById("port-trigger-out"),
      to: document.getElementById("port-about-in"),
      base: document.getElementById("edge-base-fork-about"),
      active: document.getElementById("edge-active-fork-about"),
    },
    forkEdu: {
      from: document.getElementById("port-trigger-out"),
      to: document.getElementById("port-edu-in"),
      base: document.getElementById("edge-base-fork-edu"),
      active: document.getElementById("edge-active-fork-edu"),
    },
    mergeAbout: {
      from: document.getElementById("port-about-out"),
      to: document.getElementById("port-exp-in"),
      base: document.getElementById("edge-base-merge-about"),
      active: document.getElementById("edge-active-merge-about"),
    },
    mergeEdu: {
      from: document.getElementById("port-edu-out"),
      to: document.getElementById("port-exp-in"),
      base: document.getElementById("edge-base-merge-edu"),
      active: document.getElementById("edge-active-merge-edu"),
    },
    output: {
      from: document.getElementById("port-exp-out"),
      to: document.getElementById("port-output-in"),
      base: document.getElementById("edge-base-output"),
      active: document.getElementById("edge-active-output"),
    },
  };

  if (!stage || !aboutNode || !eduNode || !expNode) return;

  const setStartButtonUI = (label, iconName = "play") => {
    if (startIcon) startIcon.innerHTML = icon(iconName, "w-4 h-4");
    if (startLabel) startLabel.textContent = label;
  };
  setStartButtonUI("Start Workflow", "play");

  const buildCurve = (x1, y1, x2, y2) => {
    const dy = y2 - y1;
    const dx = Math.abs(x2 - x1);
    if (dx < 2) {
      return `M ${x1.toFixed(1)} ${y1.toFixed(1)} L ${x2.toFixed(1)} ${y2.toFixed(1)}`;
    }
    const c = Math.max(36, Math.min(dy * 0.58, 120));
    return `M ${x1.toFixed(1)} ${y1.toFixed(1)} C ${x1.toFixed(1)} ${(y1 + c).toFixed(1)}, ${x2.toFixed(1)} ${(y2 - c).toFixed(1)}, ${x2.toFixed(1)} ${y2.toFixed(1)}`;
  };

  const isDesktopFork = () => window.innerWidth >= 1024;

  const updateEdges = () => {
    const stageRect = stage.getBoundingClientRect();
    const desktop = isDesktopFork();

    const connect = (edge, visible = true) => {
      if (!edge.from || !edge.to || !edge.base || !edge.active) return;
      if (!visible) {
        edge.base.setAttribute("d", "");
        edge.active.setAttribute("d", "");
        return;
      }
      const f = edge.from.getBoundingClientRect();
      const t = edge.to.getBoundingClientRect();
      const x1 = f.left - stageRect.left + f.width / 2;
      const y1 = f.top - stageRect.top + f.height / 2;
      const x2 = t.left - stageRect.left + t.width / 2;
      const y2 = t.top - stageRect.top + t.height / 2;
      const d = buildCurve(x1, y1, x2, y2);
      edge.base.setAttribute("d", d);
      edge.active.setAttribute("d", d);
    };

    if (desktop) {
      // Fork from Photo to BOTH About & Education; merge both into Experience
      connect(edges.forkAbout, true);
      connect(edges.forkEdu, true);
      connect(edges.mergeAbout, true);
      connect(edges.mergeEdu, true);
      connect(edges.output, true);
    } else {
      // On stacked mobile layout: clean vertical chain Trigger -> About -> Education -> Experience -> Output
      connect(edges.forkAbout, true);
      connect(edges.forkEdu, false);
      if (edges.mergeAbout.base && edges.mergeAbout.active) {
        const aboutOut = document.getElementById("port-about-out");
        const eduIn = document.getElementById("port-edu-in");
        if (aboutOut && eduIn) {
          const f = aboutOut.getBoundingClientRect();
          const t = eduIn.getBoundingClientRect();
          const d = buildCurve(
            f.left - stageRect.left + f.width / 2,
            f.top - stageRect.top + f.height / 2,
            t.left - stageRect.left + t.width / 2,
            t.top - stageRect.top + t.height / 2
          );
          edges.mergeAbout.base.setAttribute("d", d);
          edges.mergeAbout.active.setAttribute("d", d);
        }
      }
      connect(edges.mergeEdu, true);
      connect(edges.output, true);
    }
  };

  updateEdges();
  if ("ResizeObserver" in window) {
    const ro = new ResizeObserver(() => updateEdges());
    ro.observe(stage);
  }
  window.addEventListener("resize", updateEdges, { passive: true });
  document.fonts?.ready?.then(updateEdges);

  const setStatusBadge = (index, state) => {
    const badge = document.querySelector(`[data-status-badge="${index}"]`);
    if (!badge) return;
    if (state === "running") {
      badge.className = "node-status chip-sand";
      badge.textContent = "RUNNING";
    } else if (state === "waiting") {
      badge.className = "node-status chip-sand";
      badge.textContent = "REVIEW";
    } else if (state === "done") {
      badge.className = "node-status chip-accent";
      badge.textContent = "DONE";
    } else {
      badge.className = "node-status chip";
      badge.textContent = "IDLE";
    }
  };

  const scrollFocusTo = (el, block = "center") => {
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block,
    });
  };

  const setGatesVisible = (show1, show2) => {
    gate1?.classList.toggle("hidden", !show1);
    gate2?.classList.toggle("hidden", !show2);
    window.requestAnimationFrame(updateEdges);
  };

  const setPort = (id, state) => {
    const el = document.getElementById(id);
    if (el) el.dataset.portState = state;
  };

  const setEdgeState = (edge, state) => {
    if (edge?.active) edge.active.dataset.edgeState = state;
  };

  const setTriggerState = (state) => {
    if (triggerNode) triggerNode.dataset.state = state;
    setPort(
      "port-trigger-out",
      state === "done" ? "done" : state === "running" ? "running" : "ready"
    );
    if (!triggerStatus) return;
    if (state === "running") {
      triggerStatus.className = "chip-sand !px-2 !py-0.5 !text-[10px]";
      triggerStatus.textContent = "FIRING";
    } else if (state === "done") {
      triggerStatus.className = "chip-accent !px-2 !py-0.5 !text-[10px]";
      triggerStatus.textContent = "TRIGGERED";
    } else {
      triggerStatus.className = "chip-accent !px-2 !py-0.5 !text-[10px]";
      triggerStatus.textContent = "READY";
    }
  };

  const setOutputState = (state) => {
    if (outputNode) outputNode.dataset.state = state;
    setPort("port-output-in", state);
    if (!outputStatus) return;
    if (state === "done") {
      outputStatus.className = "chip-accent";
      outputStatus.textContent = "DONE";
    } else if (state === "running") {
      outputStatus.className = "chip-sand";
      outputStatus.textContent = "HANDOFF";
    } else {
      outputStatus.className = "chip";
      outputStatus.textContent = "WAITING";
    }
  };

  const setSummary = (text, tone = "neutral") => {
    if (!summary) return;
    summary.textContent = text;
    summary.className =
      tone === "done"
        ? "chip-accent"
        : tone === "running"
          ? "chip-sand"
          : "chip";
  };

  let runToken = 0;

  const resetWorkflow = () => {
    runToken += 1;
    setGatesVisible(false, false);
    setTriggerState("ready");
    Object.values(edges).forEach((edge) => setEdgeState(edge, "idle"));

    [aboutNode, eduNode, expNode].forEach((node, idx) => {
      node.dataset.state = "idle";
      setStatusBadge(idx, "idle");
    });
    [
      "port-about-in",
      "port-about-out",
      "port-edu-in",
      "port-edu-out",
      "port-exp-in",
      "port-exp-out",
    ].forEach((id) => setPort(id, "idle"));

    expRouter?.setAllRolesState("idle");
    setOutputState("idle");
    setSummary("Idle · Human-in-the-loop ready", "neutral");
    setStartButtonUI("Start Workflow", "play");
    if (triggerCardBtn) triggerCardBtn.textContent = "Run";
  };

  const completeUpTo = (targetStep) => {
    runToken += 1;
    setGatesVisible(false, false);
    setTriggerState("done");

    const showAbout = targetStep >= 0;
    const showEdu = targetStep >= 1;
    const showExp = targetStep >= 2;

    setEdgeState(edges.forkAbout, showAbout ? "done" : "idle");
    setEdgeState(edges.forkEdu, showEdu ? "done" : "idle");
    setEdgeState(edges.mergeAbout, showExp ? "done" : "idle");
    setEdgeState(edges.mergeEdu, showExp ? "done" : "idle");
    setEdgeState(edges.output, showExp ? "done" : "idle");

    aboutNode.dataset.state = showAbout ? "done" : "idle";
    setStatusBadge(0, showAbout ? "done" : "idle");
    setPort("port-about-in", showAbout ? "done" : "idle");
    setPort("port-about-out", showAbout ? "done" : "idle");

    eduNode.dataset.state = showEdu ? "done" : "idle";
    setStatusBadge(1, showEdu ? "done" : "idle");
    setPort("port-edu-in", showEdu ? "done" : "idle");
    setPort("port-edu-out", showEdu ? "done" : "idle");

    expNode.dataset.state = showExp ? "done" : "idle";
    setStatusBadge(2, showExp ? "done" : "idle");
    setPort("port-exp-in", showExp ? "done" : "idle");
    setPort("port-exp-out", showExp ? "done" : "idle");
    expRouter?.setAllRolesState(showExp ? "done" : "idle");

    setOutputState(showExp ? "done" : "idle");

    if (showExp) {
      setSummary("Profile loaded · Explore more below", "done");
      setStartButtonUI("Replay Workflow", "play");
      if (triggerCardBtn) triggerCardBtn.textContent = "Replay";
    } else {
      setSummary(`Active · Branch ${targetStep + 1} inspected`, "done");
      setStartButtonUI("Start Workflow", "play");
    }
  };

  /* Stage 3: Finalize Output */
  const runStageOutput = async (myToken) => {
    const cancelled = () => myToken !== runToken;
    setGatesVisible(false, false);

    expNode.dataset.state = "done";
    setStatusBadge(2, "done");
    setPort("port-exp-in", "done");
    setPort("port-exp-out", "done");

    setSummary("Handing off · Connecting to next section...", "running");
    setEdgeState(edges.output, "done");
    setOutputState("running");
    scrollFocusTo(outputNode, "center");

    await wait(440);
    if (cancelled()) return;

    setOutputState("done");
    setSummary("Profile loaded · Explore more below", "done");
    setStartButtonUI("Replay Workflow", "play");
    if (triggerCardBtn) triggerCardBtn.textContent = "Replay";
  };

  /* Stage 2: Merge into Experience Router & fan out roles */
  const runStageExperience = async (myToken, { hitl = true } = {}) => {
    const cancelled = () => myToken !== runToken;
    setGatesVisible(false, false);

    // Approve Branches A & B
    aboutNode.dataset.state = "done";
    eduNode.dataset.state = "done";
    setStatusBadge(0, "done");
    setStatusBadge(1, "done");
    setPort("port-about-out", "done");
    setPort("port-edu-out", "done");

    setSummary("Merging · Routing into Experience...", "running");
    setEdgeState(edges.mergeAbout, "done");
    setEdgeState(edges.mergeEdu, "done");
    scrollFocusTo(expNode, "center");

    await wait(480);
    if (cancelled()) return;

    expNode.dataset.state = "running";
    setStatusBadge(2, "running");
    setPort("port-exp-in", "running");

    if (expRouter) {
      for (let i = 0; i < expRouter.count; i += 1) {
        expRouter.setRoleState(i, "running");
        await wait(190);
        if (cancelled()) return;
        expRouter.setRoleState(i, "done");
      }
      expRouter.selectRole(0);
    }

    if (hitl) {
      expNode.dataset.state = "waiting";
      setStatusBadge(2, "waiting");
      setPort("port-exp-in", "done");
      setGatesVisible(false, true);
      setSummary("Paused · Review Experience, then click Next", "running");
      window.setTimeout(() => {
        if (!cancelled()) gate2Next?.focus({ preventScroll: true });
      }, 120);
      return;
    }

    await runStageOutput(myToken);
  };

  /* Stage 1: Trigger -> Fork into About Me & Education */
  const runWorkflow = async ({ hitl = true } = {}) => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    updateEdges();
    if (prefersReduced && !hitl) {
      completeUpTo(2);
      scrollFocusTo(aboutNode, "center");
      return;
    }

    resetWorkflow();
    const myToken = runToken;
    const cancelled = () => myToken !== runToken;

    setStartButtonUI(hitl ? "Running..." : "Auto-running...", "play");
    if (triggerCardBtn) triggerCardBtn.textContent = "...";
    setTriggerState("running");
    setSummary("Running · Forking from profile trigger...", "running");

    await wait(240);
    if (cancelled()) return;

    setTriggerState("done");
    setEdgeState(edges.forkAbout, "done");
    setEdgeState(edges.forkEdu, "done");
    scrollFocusTo(aboutNode, "center");

    await wait(480);
    if (cancelled()) return;

    aboutNode.dataset.state = "running";
    eduNode.dataset.state = "running";
    setStatusBadge(0, "running");
    setStatusBadge(1, "running");
    setPort("port-about-in", "running");
    setPort("port-edu-in", "running");
    setSummary("Running · Branches A & B in parallel...", "running");

    await wait(340);
    if (cancelled()) return;

    if (hitl) {
      aboutNode.dataset.state = "waiting";
      eduNode.dataset.state = "waiting";
      setStatusBadge(0, "waiting");
      setStatusBadge(1, "waiting");
      setPort("port-about-in", "done");
      setPort("port-edu-in", "done");
      setGatesVisible(true, false);
      setSummary("Paused · Review Branches A & B, then click Next", "running");
      window.setTimeout(() => {
        if (!cancelled()) gate1Next?.focus({ preventScroll: true });
      }, 120);
      return;
    }

    aboutNode.dataset.state = "done";
    eduNode.dataset.state = "done";
    setStatusBadge(0, "done");
    setStatusBadge(1, "done");
    setPort("port-about-in", "done");
    setPort("port-edu-in", "done");
    await wait(240);
    if (cancelled()) return;

    await runStageExperience(myToken, { hitl: false });
  };

  startBtn?.addEventListener("click", () => runWorkflow({ hitl: true }));
  triggerCardBtn?.addEventListener("click", () => runWorkflow({ hitl: true }));
  autoRunBtn?.addEventListener("click", () => runWorkflow({ hitl: false }));
  resetBtn?.addEventListener("click", () => resetWorkflow());

  gate1Next?.addEventListener("click", () => {
    runStageExperience(runToken, { hitl: true });
  });

  gate2Next?.addEventListener("click", () => {
    runStageOutput(runToken);
  });

  document.querySelectorAll("[data-jump-step]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const step = Number(btn.getAttribute("data-jump-step"));
      if (Number.isFinite(step)) completeUpTo(step);
    });
  });
}

/* ─── Editorial Automation Approach Selector ─── */
function initApproachTabs() {
  const tabList = document.getElementById("approach-tabs");
  const panel = document.getElementById("approach-panel");
  if (!tabList || !panel) return;

  let activeIndex = 0;

  const renderPanel = (stage) => {
    const chipClass = toneChipClass[stage.tone] ?? "chip-accent";
    panel.setAttribute("aria-labelledby", `approach-tab-${stage.id}`);
    panel.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line pb-4">
        <span class="font-mono text-xs text-ink-muted">Area ${escapeHtml(stage.index)} / 0${approachStages.length}</span>
        <span class="${chipClass}">${escapeHtml(stage.focus)}</span>
      </div>

      <h3 class="mt-5 text-xl font-semibold text-ink sm:text-2xl">${escapeHtml(stage.label)}</h3>
      <p class="mt-3 text-sm leading-relaxed text-ink-soft sm:text-base">${escapeHtml(stage.summary)}</p>

      <div class="mt-6 border-t border-line pt-5">
        <p class="mono-label mb-3">Primary Tools</p>
        <div class="flex flex-wrap gap-2">
          ${stage.tools.map((tool) => `<span class="chip">${escapeHtml(tool)}</span>`).join("")}
        </div>
      </div>
    `;
  };

  tabList.innerHTML = approachStages
    .map(
      (stage, idx) => `
      <button
        id="approach-tab-${escapeHtml(stage.id)}"
        type="button"
        role="tab"
        aria-selected="${idx === activeIndex}"
        aria-controls="approach-panel"
        tabindex="${idx === activeIndex ? "0" : "-1"}"
        data-stage-index="${idx}"
        class="approach-tab"
      >
        <div class="flex items-baseline justify-between gap-3">
          <div class="flex items-baseline gap-3">
            <span class="approach-tab-index font-mono text-xs text-ink-muted">${escapeHtml(stage.index)}</span>
            <span class="approach-tab-title text-sm font-medium text-ink-soft sm:text-base">${escapeHtml(stage.label)}</span>
          </div>
          <span class="hidden font-mono text-[11px] text-ink-muted sm:inline">${escapeHtml(stage.shortLabel)}</span>
        </div>
      </button>
    `
    )
    .join("");

  const tabs = Array.from(tabList.querySelectorAll('[role="tab"]'));

  const selectTab = (index, moveFocus = false) => {
    activeIndex = (index + approachStages.length) % approachStages.length;
    tabs.forEach((tab, idx) => {
      const selected = idx === activeIndex;
      tab.setAttribute("aria-selected", String(selected));
      tab.setAttribute("tabindex", selected ? "0" : "-1");
    });
    renderPanel(approachStages[activeIndex]);
    if (moveFocus) tabs[activeIndex].focus();
  };

  tabs.forEach((tab, idx) => {
    tab.addEventListener("click", () => selectTab(idx));
    tab.addEventListener("keydown", (event) => {
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        selectTab(idx + 1, true);
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        selectTab(idx - 1, true);
      } else if (event.key === "Home") {
        event.preventDefault();
        selectTab(0, true);
      } else if (event.key === "End") {
        event.preventDefault();
        selectTab(approachStages.length - 1, true);
      }
    });
  });

  renderPanel(approachStages[activeIndex]);
}

/* ─── Capabilities ─── */
function renderCapabilities() {
  const grid = document.getElementById("capabilities-grid");
  if (!grid) return;

  grid.innerHTML = capabilityGroups
    .map((group) => {
      const textTone = toneTextClass[group.tone] ?? "text-accent";
      return `
        <article class="panel reveal-item flex h-full flex-col p-6">
          <div class="flex items-center justify-between gap-2">
            <span class="font-mono text-xs ${textTone}">${escapeHtml(group.code)}</span>
            <span class="h-1.5 w-1.5 rounded-full ${toneDotClass[group.tone] ?? "bg-accent"}" aria-hidden="true"></span>
          </div>
          <h3 class="mt-3 text-base font-semibold text-ink">${escapeHtml(group.title)}</h3>
          <p class="mt-2 text-sm leading-relaxed text-ink-soft">${escapeHtml(group.description)}</p>
          <div class="mt-4 flex flex-wrap gap-1.5 pt-1">
            ${group.skills.map((skill) => `<span class="chip">${escapeHtml(skill)}</span>`).join("")}
          </div>
        </article>
      `;
    })
    .join("");
}

/* ─── Web & API Projects with category filter ─── */
function initProjects() {
  const grid = document.getElementById("projects-grid");
  const filterGroup = document.getElementById("project-filters");
  if (!grid) return;

  const renderProjectList = (filter = "all") => {
    const items =
      filter === "all"
        ? projects
        : projects.filter((p) => p.category === filter);

    grid.innerHTML = items
      .map(
        (project) => `
        <article class="panel-interactive flex h-full flex-col overflow-hidden">
          <div class="aspect-[16/10] w-full overflow-hidden border-b border-line bg-recessed">
            <img
              src="${escapeHtml(project.image)}"
              alt="${escapeHtml(project.title)}"
              loading="lazy"
              decoding="async"
              class="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
          <div class="flex flex-1 flex-col p-5">
            <header class="flex items-center justify-between gap-2">
              <h3 class="text-base font-semibold text-ink">${escapeHtml(project.title)}</h3>
              <span class="font-mono text-[10px] uppercase tracking-wider text-ink-muted">${escapeHtml(project.categoryLabel)}</span>
            </header>
            <p class="mt-2 text-sm leading-relaxed text-ink-soft">${escapeHtml(project.description)}</p>
            <div class="mt-4 flex flex-wrap gap-1.5">
              ${project.tags.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <footer class="mt-auto flex flex-wrap gap-2 pt-5">
              ${
                project.demoUrl
                  ? `<a href="${escapeHtml(project.demoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-sm-primary">${icon("globe", "w-3.5 h-3.5")}<span>Demo</span></a>`
                  : `<span class="btn-sm opacity-45 cursor-not-allowed select-none" aria-disabled="true">${icon("globe", "w-3.5 h-3.5")}<span>Private</span></span>`
              }
              ${
                project.repoUrl
                  ? `<a href="${escapeHtml(project.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn-sm">${icon("github", "w-3.5 h-3.5")}<span>GitHub</span></a>`
                  : `<span class="btn-sm opacity-45 cursor-not-allowed select-none" aria-disabled="true">${icon("github", "w-3.5 h-3.5")}<span>Private</span></span>`
              }
            </footer>
          </div>
        </article>
      `
      )
      .join("");
  };

  renderProjectList("all");

  filterGroup?.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const value = btn.getAttribute("data-filter") ?? "all";
      filterGroup.querySelectorAll("[data-filter]").forEach((el) => {
        el.setAttribute("aria-pressed", String(el === btn));
      });
      renderProjectList(value);
    });
  });
}

/* ─── Contact form submission ─── */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const submitBtn = document.getElementById("contact-submit");
  const submitText = document.getElementById("contact-submit-text");
  const spinner = document.getElementById("contact-submit-spinner");
  const statusEl = document.getElementById("contact-status");

  if (!form || !submitBtn || !submitText || !spinner || !statusEl) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    submitBtn.disabled = true;
    submitText.textContent = "Sending...";
    spinner.classList.remove("hidden");
    statusEl.textContent = "Dispatching payload...";
    statusEl.className = "font-mono text-xs text-ink-muted";

    try {
      const response = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: {
          Accept: "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      form.reset();
      statusEl.textContent = "200 OK — Message sent successfully.";
      statusEl.className = "font-mono text-xs text-accent";
    } catch {
      statusEl.textContent =
        "Could not send right now. Please try emailing mhddfajar@gmail.com.";
      statusEl.className = "font-mono text-xs text-sand";
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = "Send Message";
      spinner.classList.add("hidden");
    }
  });
}

/* ─── Subtle scroll reveals (safe default visible) ─── */
function initScrollReveals() {
  const items = Array.from(document.querySelectorAll(".reveal-item"));
  if (items.length === 0) return;

  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  if (prefersReduced || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );

  items.forEach((el) => observer.observe(el));
}

/* ─── Boot ─── */
renderProfileBasics();
initNavigation();
renderEducation();
const expRouter = initExperienceRouter();
initProfileWorkflow(expRouter);
initApproachTabs();
renderCapabilities();
initProjects();
initContactForm();
initScrollReveals();
