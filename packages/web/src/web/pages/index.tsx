import { useEffect, useState } from "react";
import {
  Boxes,
  ChevronDown,
  CircleUserRound,
  ClipboardCheck,
  Crosshair,
  ScanLine,
  Shield,
  TriangleAlert,
} from "lucide-react";
import { severities, tone, type Severity } from "../components/bastion/data";
import { Threats } from "../components/bastion/threats";
import { Assets, Compliance, Incidents } from "../components/bastion/views";
import "../components/bastion/bastion.css";

const tabs = [
  { name: "Threats", icon: Crosshair, n: 44, color: "pink" },
  { name: "Incidents", icon: TriangleAlert, n: 5, color: "pink" },
  { name: "Assets", icon: Boxes, n: 12, color: "amber" },
  { name: "Compliance", icon: ClipboardCheck, n: 4, color: "amber" },
] as const;
type Tab = (typeof tabs)[number]["name"];
const getTab = (): Tab =>
  tabs.find((t) => `#${t.name.toLowerCase()}` === window.location.hash)?.name || "Threats";
export default function Index() {
  const [tab, setTab] = useState<Tab>(getTab),
    [severity, setSeverity] = useState<Severity>("All"),
    [sec, setSec] = useState(0),
    [profile, setProfile] = useState(false);
  useEffect(() => {
    const sync = () => setTab(getTab());
    window.addEventListener("hashchange", sync);
    const id = setInterval(() => setSec((s) => s + 1), 1000);
    return () => {
      window.removeEventListener("hashchange", sync);
      clearInterval(id);
    };
  }, []);
  const clock = new Date(Date.UTC(2026, 11, 7, 14, 32, 8 + sec)).toISOString().slice(11, 19);
  return (
    <div className="bastion">
      <header className="masthead">
        <a
          className="brand"
          href="#threats"
          onClick={() => setTab("Threats")}
          aria-label="Bastion Threats home"
        >
          <span className="brand-mark">
            <Shield size={24} />
            <ScanLine size={11} />
          </span>
          <span>
            <strong>BASTION</strong>
            <small>
              Velmora Freight <b>·</b> EU-West SOC
            </small>
          </span>
        </a>
        <nav aria-label="Dashboard sections" className="main-nav">
          {tabs.map(({ name, icon: Icon, n, color }) => (
            <a
              key={name}
              href={`#${name.toLowerCase()}`}
              aria-current={tab === name ? "page" : undefined}
              onClick={() => setTab(name)}
            >
              <Icon size={16} />
              <span>{name}</span>
              <b className={"badge " + color}>{n}</b>
            </a>
          ))}
        </nav>
        <div className="header-tools">
          <div className="severity">
            <span className="minor">SEVERITY</span>
            <div className="segmented" aria-label="Severity filter">
              {severities.map((s) => (
                <button key={s} aria-pressed={s === severity} onClick={() => setSeverity(s)}>
                  <i className={"led " + (s === "All" ? "neutral" : tone(s))} />
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="clock">
            <strong>
              {clock} <span>UTC</span>
            </strong>
            <small>MON, DEC 07 · SHIFT B</small>
          </div>
          <div className="profile-wrap">
            <button
              className="profile"
              aria-label="Operator profile"
              aria-expanded={profile}
              onClick={() => setProfile((v) => !v)}
            >
              <CircleUserRound size={19} />
              <ChevronDown size={10} />
            </button>
            {profile && (
              <div className="profile-menu panel">
                <div className="kicker teal">SHIFT B · EU-WEST SOC</div>
                <strong>Rhea Castellanos</strong>
                <small>Demo SOC operator</small>
              </div>
            )}
          </div>
        </div>
      </header>
      <main className="workspace" key={tab}>
        {tab === "Threats" ? (
          <Threats severity={severity} />
        ) : tab === "Incidents" ? (
          <Incidents severity={severity} />
        ) : tab === "Assets" ? (
          <Assets severity={severity} />
        ) : (
          <Compliance severity={severity} />
        )}
      </main>
      <footer className="status-footer">
        <span>
          <span className="led" /> BASTION SOC <b>·</b> DEMO ENVIRONMENT
        </span>
        <span>
          SYNTHETIC TELEMETRY <b>·</b> NO LIVE CONNECTION
        </span>
      </footer>
    </div>
  );
}
