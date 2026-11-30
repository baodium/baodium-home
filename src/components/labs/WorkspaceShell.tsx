"use client";

import Link from "next/link";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  Panel,
  PanelGroup,
  PanelResizeHandle,
  type ImperativePanelHandle,
} from "react-resizable-panels";
import { Header } from "@/components/site/Header";
import { Dialog } from "@/components/ui/Dialog";
import { Kbd } from "@/components/ui/Kbd";
import { relatedLessonForIncident } from "@/lib/products/incident-links";
import type { LabRuntime } from "@/lib/products/runtime";
import { clock } from "@/lib/products/telemetry";
import { PRODUCTS, findIncident } from "@/lib/products/registry";
import { LarderRuntime } from "@/lib/products/larder";
import { NorthlightRuntime } from "@/lib/products/northlight";
import { NorthlightResumeRuntime } from "@/lib/products/northlight-resume";
import { PorchRuntime } from "@/lib/products/porch";
import type { ProductId } from "@/lib/products/types";
import { OpsConsole, type ConsoleTab } from "@/components/products/OpsConsole";
import { LarderApp, PaymentsConfig } from "@/components/products/larder/LarderApp";
import {
  CacheRulesConfig,
  DatabaseConfig,
  NorthlightApp,
  SteeringConfig,
} from "@/components/products/northlight/NorthlightApp";
import { PorchApp, AuthConfig, FanoutConfig } from "@/components/products/porch/PorchApp";
import "@/components/products/product-labs.css";
import "./workspace-shell.css";

function create(product: ProductId, incident: string): LabRuntime {
  const def = findIncident(product, incident)!;
  if (product === "larder") return new LarderRuntime(def).boot();
  if (product === "northlight") {
    return (incident === "resume" ? new NorthlightResumeRuntime(def) : new NorthlightRuntime(def)).boot();
  }
  return new PorchRuntime(def).boot();
}

const noop = () => () => {};
const zero = () => 0;
const onClient = () => true;
const onServer = () => false;

const TAB_BY_KEY: Record<string, ConsoleTab> = {
  o: "overview",
  l: "logs",
  t: "traces",
  c: "code",
  r: "releases",
};

function useMediaMin(px: number) {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const mq = window.matchMedia(`(min-width: ${px}px)`);
      mq.addEventListener("change", onStoreChange);
      return () => mq.removeEventListener("change", onStoreChange);
    },
    () => (typeof window !== "undefined" ? window.matchMedia(`(min-width: ${px}px)`).matches : true),
    () => true,
  );
}

function useGuided() {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === "undefined") return () => {};
      const onPop = () => onStoreChange();
      window.addEventListener("popstate", onPop);
      return () => window.removeEventListener("popstate", onPop);
    },
    () => {
      if (typeof window === "undefined") return false;
      return new URLSearchParams(window.location.search).get("guided") === "1";
    },
    () => false,
  );
}

function formatDuration(ms: number) {
  const total = Math.max(0, Math.floor(ms / 1000));
  const m = Math.floor(total / 60);
  const s = total % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s.toString().padStart(2, "0")}s`;
}

function TimeTaken({ startedAt }: { startedAt: number }) {
  const [label] = useState(() => formatDuration(performance.now() - startedAt));
  return <span> · {label}</span>;
}

export function WorkspaceShell({ product, incident }: { product: ProductId; incident: string }) {
  const def = PRODUCTS[product];
  const current = findIncident(product, incident)!;
  const mounted = useSyncExternalStore(noop, onClient, onServer);
  const initial = useMemo(() => (mounted ? create(product, incident) : null), [mounted, product, incident]);
  const [restarted, setRestarted] = useState<LabRuntime | null>(null);
  const runtime = restarted ?? initial;
  const [generation, setGeneration] = useState(0);
  const [focus, setFocus] = useState(false);
  const [helpOpen, setHelpOpen] = useState(false);
  const [tab, setTab] = useState<ConsoleTab>("overview");
  const [hintStep, setHintStep] = useState(0);
  const [sessionStartedAt, setSessionStartedAt] = useState(() => performance.now());
  const [copyState, setCopyState] = useState<"idle" | "copied" | "failed">("idle");
  const briefRef = useRef<ImperativePanelHandle>(null);
  const briefDefaultApplied = useRef(false);
  const wide = useMediaMin(1024);
  const roomy = useMediaMin(1280);
  const guided = useGuided();
  const revealedHints = guided ? current.steps.length : hintStep;
  useSyncExternalStore(runtime?.subscribe ?? noop, runtime?.getVersion ?? zero, zero);

  useEffect(() => {
    if (!runtime) return;
    runtime.start();
    return () => runtime.stop();
  }, [runtime]);

  useEffect(() => {
    document.documentElement.classList.add("pl-locked");
    return () => document.documentElement.classList.remove("pl-locked");
  }, []);

  useEffect(() => {
    const panel = briefRef.current;
    if (!panel) return;
    if (focus || !roomy) panel.collapse();
    else panel.expand();
  }, [focus, roomy]);

  useEffect(() => {
    if (briefDefaultApplied.current) return;
    const panel = briefRef.current;
    if (!panel || !wide) return;
    briefDefaultApplied.current = true;
    if (!roomy) panel.collapse();
  }, [wide, roomy]);

  const restart = () => {
    setRestarted(create(product, incident));
    setGeneration((value) => value + 1);
    setHintStep(0);
    setTab("overview");
    setSessionStartedAt(performance.now());
  };

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable ||
          target.closest(".cm-editor"));

      if (event.key === "?" && !event.metaKey && !event.ctrlKey && !event.altKey && !typing) {
        event.preventDefault();
        setHelpOpen(true);
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        setTab("code");
        window.dispatchEvent(new CustomEvent("workspace:run-tests"));
        return;
      }

      if ((event.metaKey || event.ctrlKey) && event.shiftKey && event.key.toLowerCase() === "d") {
        event.preventDefault();
        setTab("code");
        window.dispatchEvent(new CustomEvent("workspace:deploy"));
        return;
      }

      if (typing) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key.toLowerCase() === "g") {
        const onSecond = (second: KeyboardEvent) => {
          window.removeEventListener("keydown", onSecond, true);
          if (second.metaKey || second.ctrlKey || second.altKey) return;
          const next = TAB_BY_KEY[second.key.toLowerCase()];
          if (next) {
            second.preventDefault();
            setTab(next);
          }
        };
        window.addEventListener("keydown", onSecond, true);
        window.setTimeout(() => window.removeEventListener("keydown", onSecond, true), 800);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const checks = runtime?.checks() ?? current.checks.map((check) => ({ ...check, done: false, detail: "Starting" }));
  const openChecks = checks.filter((check) => !check.done).length;
  const resolved = runtime?.resolvedAt;
  const index = def.incidents.findIndex((item) => item.id === current.id);
  const next = def.incidents[index + 1];
  const lesson = relatedLessonForIncident(current.id);
  const liveCode = runtime?.code
    ? runtime.releases.find((release) => release.state === "live" && release.source !== undefined)
    : undefined;

  let app: ReactNode = <div className="pl-booting">Starting {def.name}…</div>;
  let config: ReactNode = null;
  if (runtime instanceof LarderRuntime) {
    app = <LarderApp key={generation} runtime={runtime} />;
    if (current.id === "double-charge") config = <PaymentsConfig runtime={runtime} />;
  }
  if (runtime instanceof NorthlightRuntime) {
    app = <NorthlightApp key={generation} runtime={runtime} />;
    if (current.id === "frankfurt") config = <SteeringConfig runtime={runtime} />;
    if (current.id === "cache-key") config = <CacheRulesConfig runtime={runtime} />;
    if (runtime instanceof NorthlightResumeRuntime) config = <DatabaseConfig runtime={runtime} />;
  }
  if (runtime instanceof PorchRuntime) {
    app = <PorchApp key={generation} runtime={runtime} />;
    if (current.id === "signin") config = <AuthConfig runtime={runtime} />;
    if (current.id === "slow-posts") config = <FanoutConfig runtime={runtime} />;
  }

  const brief = (
    <div className="ws-brief">
      <figure className="ws-report">
        <figcaption>
          <strong>{current.ticket.from}</strong>
          <span>
            {current.ticket.role}, {current.ticket.at}
          </span>
        </figcaption>
        <blockquote>{current.ticket.body}</blockquote>
      </figure>

      <section className="ws-section" aria-labelledby="ws-objective-title">
        <h2 id="ws-objective-title">Objective</h2>
        <p>{current.objective}</p>
      </section>

      <section className="ws-section pl-resolution" aria-labelledby="ws-checks-title" aria-live="polite">
        <h2 id="ws-checks-title">{resolved ? `Resolved at ${clock(resolved)}` : "Resolution checks"}</h2>
        <ul className="ws-checks">
          {checks.map((check) => (
            <li key={check.id} data-done={check.done}>
              <span className="pl-check" aria-hidden="true" />
              <span>
                {check.label}
                <small>{check.detail}</small>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="ws-hints" aria-label="Hints">
        <details
          open={guided || revealedHints > 0}
          onToggle={(event) => {
            if (!(event.target instanceof HTMLDetailsElement)) return;
            if (event.target.open && hintStep === 0) setHintStep(1);
          }}
        >
          <summary>Hints</summary>
          <ol>
            {current.steps.map((step, i) => {
              const unlocked = i < revealedHints;
              return (
                <li key={step} data-locked={!unlocked || undefined}>
                  {unlocked ? step : "Reveal the next hint when you need it."}
                </li>
              );
            })}
          </ol>
          {!guided && revealedHints < current.steps.length ? (
            <button
              type="button"
              className="ws-ghost"
              style={{ marginTop: 8 }}
              onClick={() => setHintStep((value) => Math.min(current.steps.length, value + 1))}
            >
              Reveal next hint
            </button>
          ) : null}
        </details>
      </section>

      {resolved ? (
        <section className="ws-success" id="review" aria-labelledby="review-title">
          <h2 id="review-title">What happened in {def.name}</h2>
          <p>
            Resolved at {clock(resolved)}
            <TimeTaken startedAt={sessionStartedAt} />
          </p>
          <dl>
            <div>
              <dt>Cause</dt>
              <dd>{current.review.cause}</dd>
            </div>
            <div>
              <dt>Fix</dt>
              <dd>{current.review.fix}</dd>
            </div>
            {liveCode?.source ? (
              <div>
                <dt>Deployed</dt>
                <dd>
                  <pre>{liveCode.source}</pre>
                </dd>
              </div>
            ) : null}
          </dl>
          <div className="ws-success-links">
            {lesson ? (
              <Link href={lesson.href}>Related lesson: {lesson.title}</Link>
            ) : null}
            {next ? (
              <Link href={`/sre-labs/${def.id}/${next.id}`}>Next in {def.name}: {next.title}</Link>
            ) : null}
            <Link href="/labs">Back to Labs</Link>
          </div>
        </section>
      ) : null}
    </div>
  );

  const pageUrl =
    typeof window !== "undefined"
      ? window.location.href
      : `https://baodium.com/labs/incidents/${def.id}/${current.id}`;

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pageUrl);
      setCopyState("copied");
      window.setTimeout(() => setCopyState("idle"), 2000);
    } catch {
      setCopyState("failed");
      window.setTimeout(() => setCopyState("idle"), 2000);
    }
  }

  return (
    <div className="ws-root pl-root">
      <Header />
      <div id="main" className="ws-main" role="main">
        <div className="ws-bar">
          <span className="ws-bar-product">{def.name}</span>
          <h1 className="ws-bar-title">{current.title}</h1>
          <span className="ws-bar-checks" data-open={openChecks} aria-live="polite">
            <span className="ws-bar-dot" aria-hidden="true" />
            {openChecks === 0 ? "All checks passed" : `${openChecks} check${openChecks === 1 ? "" : "s"} open`}
          </span>
          <div className="ws-bar-actions">
            <button type="button" className="ws-ghost" onClick={restart}>
              Restart
            </button>
            {wide ? (
              <button
                type="button"
                className="ws-ghost"
                aria-pressed={focus || !roomy ? true : focus}
                onClick={() => {
                  if (!roomy) {
                    const panel = briefRef.current;
                    if (!panel) return;
                    if (panel.isCollapsed()) {
                      panel.expand();
                      setFocus(false);
                    } else {
                      panel.collapse();
                      setFocus(true);
                    }
                    return;
                  }
                  setFocus((value) => !value);
                }}
              >
                {roomy ? (focus ? "Show brief" : "Focus") : "Brief"}
              </button>
            ) : null}
            <button type="button" className="ws-ghost" aria-label="Keyboard shortcuts" onClick={() => setHelpOpen(true)}>
              ?
            </button>
          </div>
        </div>

        {wide ? (
          <div className="ws-body">
            <PanelGroup
              direction="horizontal"
              className="ws-panels"
              autoSaveId="baodium-workspace-layout-v2"
            >
              <Panel
                ref={briefRef}
                id="brief"
                order={1}
                defaultSize={21}
                minSize={18}
                collapsible
                collapsedSize={0}
                className="ws-pane ws-pane-brief"
              >
                {brief}
              </Panel>
              <PanelResizeHandle className="ws-resize" aria-label="Resize brief panel" />
              <Panel
                id="product"
                order={2}
                defaultSize={39}
                minSize={39}
                className="ws-pane ws-pane-product pl-product-pane"
                data-testid="product-pane"
              >
                {app}
              </Panel>
              <PanelResizeHandle className="ws-resize" aria-label="Resize tools panel" />
              <Panel id="tools" order={3} defaultSize={40} minSize={29} className="ws-pane ws-pane-tools">
                {runtime ? (
                  <OpsConsole key={generation} runtime={runtime} config={config} tab={tab} onTabChange={setTab} />
                ) : (
                  <div className="pl-console pl-booting">Loading telemetry</div>
                )}
              </Panel>
            </PanelGroup>
          </div>
        ) : (
          <div className="ws-narrow">
            <div className="ws-narrow-notice">
              <p>
                The workspace needs a screen at least 1024 px wide. Open this page on a laptop or desktop.
              </p>
              <button type="button" className="ws-ghost" onClick={() => void copyLink()}>
                {copyState === "copied"
                  ? "Link copied"
                  : copyState === "failed"
                    ? "Copy failed"
                    : "Copy link"}
              </button>
            </div>
            {brief}
          </div>
        )}
      </div>

      <Dialog open={helpOpen} onOpenChange={setHelpOpen} title="Keyboard shortcuts">
        <ul className="ws-help-list">
          <li>
            <span>Overview</span>
            <span className="ws-help-keys">
              <Kbd>g</Kbd>
              <Kbd>o</Kbd>
            </span>
          </li>
          <li>
            <span>Logs</span>
            <span className="ws-help-keys">
              <Kbd>g</Kbd>
              <Kbd>l</Kbd>
            </span>
          </li>
          <li>
            <span>Traces</span>
            <span className="ws-help-keys">
              <Kbd>g</Kbd>
              <Kbd>t</Kbd>
            </span>
          </li>
          <li>
            <span>Code</span>
            <span className="ws-help-keys">
              <Kbd>g</Kbd>
              <Kbd>c</Kbd>
            </span>
          </li>
          <li>
            <span>Releases</span>
            <span className="ws-help-keys">
              <Kbd>g</Kbd>
              <Kbd>r</Kbd>
            </span>
          </li>
          <li>
            <span>Run tests</span>
            <span className="ws-help-keys">
              <Kbd>⌘</Kbd>
              <Kbd>Enter</Kbd>
            </span>
          </li>
          <li>
            <span>Deploy</span>
            <span className="ws-help-keys">
              <Kbd>⌘</Kbd>
              <Kbd>⇧</Kbd>
              <Kbd>D</Kbd>
            </span>
          </li>
          <li>
            <span>This dialog</span>
            <span className="ws-help-keys">
              <Kbd>?</Kbd>
            </span>
          </li>
        </ul>
      </Dialog>
    </div>
  );
}
