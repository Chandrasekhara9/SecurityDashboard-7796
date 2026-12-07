/* oxlint-disable jsx-a11y/prefer-tag-over-role -- The inline coverage SVG includes a dynamic accessible chart label. */
import { DetailDialog } from "./detail-dialog";
import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleAlert,
  Download,
  Globe2,
  HardDrive,
  Monitor,
  Search,
  Server,
  ShieldCheck,
  UserRound,
} from "lucide-react";
import { assets, controls, frameworks, incidents, tone, type Severity } from "./data";
import { Exposure } from "./visuals";

const steps = [
  "Confirm botnet source ranges",
  "Geo-block and rate limit the portal",
  "Force reset for compromised accounts",
  "Enforce step-up MFA on portal sign-in",
  "Revoke sessions issued after 14:00",
  "Verify recovery metrics",
  "Close out the incident",
];
function exportIncidents() {
  const url = URL.createObjectURL(
    new Blob(
      [
        [
          "ID,Title,Severity,Status",
          ...incidents.map((i) => `${i.id},"${i.title}",${i.sev},${i.status}`),
        ].join("\n"),
      ],
      { type: "text/csv" },
    ),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "bastion-demo-incidents.csv";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
export function Incidents({ severity }: { severity: Severity }) {
  const [id, setId] = useState(incidents[0]!.id),
    [completed, setCompleted] = useState<Record<string, number>>({ [incidents[0]!.id]: 3 });
  const list = incidents.filter((i) => severity === "All" || severity === i.sev),
    item = list.find((i) => i.id === id) || list[0]!;
  const done = completed[item.id] || 0;
  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">
            <span className="led" />
            INCIDENTS <b>/</b> RESPONSE
          </div>
          <h1>Incident response queue</h1>
          <p>
            5 open <b>·</b> 8 in the last 24 h <b>·</b> Median time to contain: 11 min
          </p>
        </div>
        <div className="head-actions">
          <span className="control">
            <UserRound size={14} /> 4 on shift
          </span>
          <button className="control" onClick={exportIncidents}>
            <Download size={14} /> Export report
          </button>
        </div>
      </div>
      <div className="incident-layout">
        <section className="panel queue">
          <div className="kicker">
            QUEUE <span>{list.length} SHOWN</span>
          </div>
          <h2>By severity, newest first</h2>
          <div className="queue-counts">
            {["Critical", "High", "Medium", "Low"].map((x, i) => (
              <div className={tone(x)} key={x}>
                <strong>{[1, 2, 3, 2][i]}</strong>
                <small>{x}</small>
              </div>
            ))}
          </div>
          <div className="queue-list">
            {list.map((i) => (
              <button
                className={"queue-item " + tone(i.sev) + (item.id === i.id ? " selected" : "")}
                key={i.id}
                onClick={() => setId(i.id)}
              >
                <span className="queue-id">
                  <i className="led" />
                  {i.id} <small>{i.time} ago</small>
                  <ChevronRight size={13} />
                </span>
                <strong>{i.title}</strong>
                <span className="queue-status">
                  <span className={"badge " + tone(i.sev)}>{i.sev}</span>
                  <span>{i.status}</span>
                  <i>
                    <b style={{ width: i.progress + "%" }} />
                  </i>
                </span>
              </button>
            ))}
          </div>
        </section>
        <div className="incident-main">
          <section className={"panel incident-banner " + tone(item.sev)}>
            <div>
              <div className="kicker">
                {item.id} <span className={"badge " + tone(item.sev)}>{item.sev}</span>{" "}
                <span className="badge teal">{item.status}</span>
              </div>
              <h2>{item.title}</h2>
              <p>{item.host} · Velmora Freight security response</p>
            </div>
            <div className="contain">
              <small>CONTAINMENT TARGET</small>
              <strong>{item.sev === "Critical" ? "00:18:34" : "00:42:16"}</strong>
            </div>
          </section>
          <section className="panel timeline">
            <div className="panel-head">
              <div>
                <div className="kicker">TIMELINE</div>
                <h2>Detection to containment</h2>
              </div>
              <span className="minor">OPENED {item.time.toUpperCase()} AGO</span>
            </div>
            <div className="timeline-line">
              {[
                "Signal detected",
                "Matched watchlist",
                "Severity confirmed",
                "Impact assessed",
                "Containment started",
                "Monitoring",
              ].map((s, i) => (
                <div key={s} className={i < 2 ? "pink" : i < 4 ? "amber" : "teal"}>
                  <span>14:{["02", "04", "08", "11", "15", "21"][i]} UTC</span>
                  <i />
                  <strong>{s}</strong>
                </div>
              ))}
            </div>
            <div className="terminal">
              &gt; bastion audit log · {item.id.toLowerCase()}
              <br />
              &gt; monitoring {item.host} · {item.status.toLowerCase()}
              <span className="teal"> ▌</span>
            </div>
          </section>
          <div className="incident-foot">
            <section className="panel hosts">
              <div className="kicker">AFFECTED HOSTS</div>
              <h2>3 in scope</h2>
              {[item.host, "web-dmz-02", "idp-proxy-01"].map((h, i) => (
                <div className="host" key={h + i}>
                  <div>
                    <strong>{h}</strong>
                    <small>{["Primary host", "Related service", "Identity proxy"][i]}</small>
                  </div>
                  <span className={"badge " + (i === 2 ? "blue" : "amber")}>
                    {i === 2 ? "Monitoring" : "In scope"}
                  </span>
                </div>
              ))}
            </section>
            <section className="panel playbook">
              <div className="panel-head">
                <div>
                  <div className="kicker">PLAYBOOK · DEMO</div>
                  <h2>
                    {item.sev === "Critical" ? "PB-07 Account takeover" : "PB-02 Incident triage"}
                  </h2>
                </div>
                <span className="mono teal">
                  {done}/{steps.length}
                </span>
              </div>
              {(item.sev === "Critical"
                ? steps
                : [
                    "Verify the original signal",
                    "Collect affected system details",
                    "Review recent changes",
                    "Assign a responder",
                    "Contain the issue",
                    "Verify recovery metrics",
                    "Close out the incident",
                  ]
              ).map((s, i) => (
                <div className="step" key={s}>
                  <span className={i < done ? "checked" : ""}>
                    {i < done && <Check size={11} />}
                  </span>
                  {s}
                </div>
              ))}
              <button
                className="control action"
                disabled={done === steps.length}
                onClick={() => setCompleted((v) => ({ ...v, [item.id]: done + 1 }))}
              >
                {done === steps.length ? "Playbook complete" : "Complete next demo step"}{" "}
                <ArrowUpRight size={13} />
              </button>
            </section>
          </div>
        </div>
      </div>
    </>
  );
}

export function Assets({ severity }: { severity: Severity }) {
  const [search, setSearch] = useState(""),
    [type, setType] = useState("All"),
    [patch, setPatch] = useState("Any patch"),
    [internet, setInternet] = useState(false),
    [zone, setZone] = useState<string | null>(null),
    [selected, setSelected] = useState<(typeof assets)[number] | null>(null);
  const list = assets.filter(
    (a) =>
      (!search || a.join(" ").toLowerCase().includes(search.toLowerCase())) &&
      (type === "All" || a[5] === type) &&
      (patch === "Any patch" ||
        (patch === "Missing" ? a[3] !== "Up to date" : a[3] === "Up to date")) &&
      (!internet || a[6]) &&
      (!zone || a[2] === zone) &&
      (severity === "All" ||
        (a[4] >= 80 ? "Critical" : a[4] >= 60 ? "High" : "Medium") === severity),
  );
  const selectZone = (v: string) => setZone((z) => (z === v ? null : v));
  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">
            <span className="led" />
            ASSETS <b>/</b> INVENTORY
          </div>
          <h1>Every device, ranked by risk</h1>
          <p>
            Servers, laptops, cloud storage and warehouse OT <b>·</b> Synced 2 min ago
          </p>
        </div>
        <div className="head-actions asset-totals">
          {[
            ["418", "Assets", ""],
            ["12", "At risk", "pink"],
            ["37", "Missing patches", "amber"],
            ["9", "Internet-facing", "teal"],
          ].map(([n, t, c]) => (
            <span key={t} className="control">
              <b className={c}>{n}</b>
              {t}
            </span>
          ))}
        </div>
      </div>
      <div className="panel asset-toolbar">
        <label className="control search">
          <Search size={15} />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search host, OS or zone"
            aria-label="Search host, OS or zone"
          />
        </label>
        <div className="segmented">
          {["All", "Servers", "Laptops", "Cloud", "OT"].map((t) => (
            <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>
              {t}
            </button>
          ))}
        </div>
        <div className="segmented">
          {["Any patch", "Missing", "Up to date"].map((t) => (
            <button key={t} aria-pressed={t === patch} onClick={() => setPatch(t)}>
              {t}
            </button>
          ))}
        </div>
        <button className="control" aria-pressed={internet} onClick={() => setInternet((v) => !v)}>
          <Globe2 size={13} /> Internet-facing
        </button>
        <span className="minor asset-count">
          {list.length} OF {assets.length} SHOWN
        </span>
      </div>
      <div className="asset-layout">
        <section className="panel exposure">
          <div className="panel-head">
            <div>
              <div className="kicker">EXPOSURE MAP</div>
              <h2>Zones lit by risk</h2>
            </div>
            <div className="exp-legend">
              {["Critical", "High", "Medium", "Low"].map((t) => (
                <span className={tone(t)} key={t}>
                  <i className="led" />
                  {t}
                </span>
              ))}
            </div>
          </div>
          <p className="minor exp-hint">
            {zone
              ? `SHOWING ${zone.toUpperCase()} · SELECT AGAIN TO CLEAR`
              : "SELECT A ZONE TO FILTER THE INVENTORY"}
          </p>
          <Exposure active={zone} select={selectZone} />
          <div className="zone-pills exposure-foot">
            {["DMZ", "Data center", "Cloud", "Office", "Warehouse OT"].map((z, i) => (
              <button key={z} className={zone === z ? "chosen" : ""} onClick={() => selectZone(z)}>
                <i />
                {z} <span>{[3, 2, 2, 3, 2][i]} at risk</span>
              </button>
            ))}
          </div>
        </section>
        <section className="panel inventory">
          <div className="panel-head">
            <div>
              <div className="kicker">DEVICE INVENTORY</div>
              <h2>Sorted by risk score</h2>
            </div>
            <span className="minor">RISK · PATCH · EXPOSURE</span>
          </div>
          <div className="device-grid">
            {list.map((a) => {
              const Icon = a[5] === "Laptops" ? Monitor : a[5] === "Cloud" ? HardDrive : Server;
              const c = a[4] >= 80 ? "pink" : a[4] >= 60 ? "orange" : "amber";
              return (
                <button className="device" key={a[0]} onClick={() => setSelected(a)}>
                  <div className="device-top">
                    <span className={"device-icon " + c}>
                      <Icon size={16} />
                    </span>
                    <div>
                      <strong>{a[0]}</strong>
                      <small>
                        {a[1]} · {a[2]}
                      </small>
                    </div>
                    <b className={"device-score " + c}>{a[4]}</b>
                  </div>
                  <div className="device-bottom">
                    <span
                      className={
                        "badge " +
                        (a[3] === "Up to date"
                          ? "teal"
                          : a[3] === "Critical patch"
                            ? "pink"
                            : "amber")
                      }
                    >
                      {a[3]}
                    </span>
                    {a[6] && (
                      <small>
                        <Globe2 size={11} /> Internet
                      </small>
                    )}
                  </div>
                </button>
              );
            })}
            {list.length === 0 && <p className="empty">No devices match these filters.</p>}
          </div>
        </section>
      </div>
      {selected && (
        <DetailDialog label="Asset details" close={() => setSelected(null)}>
          <div className="panel-head">
            <div>
              <div className="kicker">DEMO ASSET DETAILS</div>
              <h2>{selected[0]}</h2>
            </div>
            <button className="control" onClick={() => setSelected(null)}>
              Close
            </button>
          </div>
          <dl>
            {[
              ["OS / service", selected[1]],
              ["Zone", selected[2]],
              ["Patch status", selected[3]],
              ["Risk", `${selected[4]}/100`],
              ["Internet-facing", selected[6] ? "Yes" : "No"],
            ].map(([k, v]) => (
              <div key={k}>
                <dt>{k}</dt>
                <dd>{v}</dd>
              </div>
            ))}
          </dl>
        </DetailDialog>
      )}
    </>
  );
}

const heatRows = ["Access", "Network", "Endpoints", "Data", "Logging", "Vendors"];
const heat = [
  "020021001011",
  "001111000111",
  "222222220002",
  "222222221000",
  "111101111111",
  "222222200000",
];
const controlTone = (v: string) =>
  v === "Collected" ? "teal" : v === "Missing" ? "pink" : v === "Expired" ? "amber" : "blue";
export function Compliance({ severity }: { severity: Severity }) {
  const [filter, setFilter] = useState("All"),
    [fw, setFw] = useState<number | null>(null);
  const visible = controls.filter(
    (v) =>
      (severity === "All" || severity === v[2]) &&
      (filter === "All" || (filter === "Passing" ? v[3] === "Collected" : v[3] !== "Collected")),
  );
  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">
            <span className="led" />
            COMPLIANCE <b>/</b> CONTINUOUS
          </div>
          <h1>Audit readiness, control by control</h1>
          <p>
            4 frameworks <b>·</b> 289 controls <b>·</b> Evidence collected automatically where
            possible
          </p>
        </div>
        <div className="head-actions">
          <span className="control">
            <UserRound size={14} /> Owner <strong>Ines Varga</strong> · GRC lead
          </span>
        </div>
      </div>
      <div className="compliance-top">
        <section className="panel coverage">
          <div className="panel-head">
            <div>
              <div className="kicker">FRAMEWORKS</div>
              <h2>Coverage by framework</h2>
            </div>
            <span className="minor">4 TRACKED</span>
          </div>
          <div className="coverage-inner">
            <svg
              viewBox="0 0 230 230"
              role="img"
              aria-label={
                fw === null
                  ? "Overall coverage 88 percent"
                  : `${frameworks[fw]![0]} coverage ${frameworks[fw]![2]} percent`
              }
            >
              {frameworks.map(([name, , value, c], i) => {
                const r = 97 - i * 15;
                return (
                  <g key={name} opacity={fw !== null && fw !== i ? 0.38 : 1}>
                    <circle cx="115" cy="115" r={r} fill="none" stroke="#243940" strokeWidth="8" />
                    <circle
                      transform="rotate(-90 115 115)"
                      cx="115"
                      cy="115"
                      r={r}
                      fill="none"
                      stroke={c}
                      strokeWidth="8"
                      strokeLinecap="round"
                      pathLength="100"
                      strokeDasharray={`${value} 100`}
                      style={{ filter: `drop-shadow(0 0 5px ${c}66)` }}
                    />
                  </g>
                );
              })}
              <text x="115" y="123" textAnchor="middle" className="coverage-value">
                {fw === null ? 88 : frameworks[fw]![2]}
              </text>
              <text x="115" y="141" textAnchor="middle" className="svg-minor">
                {fw === null ? "OVERALL SCORE" : "COVERAGE %"}
              </text>
            </svg>
            <div>
              {frameworks.map(([n, d, v, c], i) => (
                <button
                  aria-pressed={fw === i}
                  className="framework"
                  key={n}
                  onClick={() => setFw((f) => (f === i ? null : i))}
                >
                  <span style={{ background: c }} />
                  <div>
                    <strong>{n}</strong>
                    <small>{d}</small>
                  </div>
                  <b>{v}%</b>
                </button>
              ))}
            </div>
          </div>
        </section>
        <section className="panel audit">
          <div className="kicker teal">EXTERNAL AUDIT</div>
          <h2>SECURE-27 recertification audit</h2>
          <p>Harrow & Lind Assurance</p>
          <div className="days">
            23{" "}
            <span>
              DAYS
              <br />
              09:27:39
            </span>
          </div>
          <div className="readiness">
            <span>Readiness</span>
            <b>87%</b>
          </div>
          <div className="progress">
            <i />
          </div>
          <div className="readiness">
            <span>Today</span>
            <b>23 d to fieldwork</b>
          </div>
          <div className="audit-bars">
            {Array.from({ length: 25 }, (_, i) => (
              <i
                className={
                  i === 0 ? "start" : i === 16 ? "blue" : i === 20 ? "amber" : i > 21 ? "pink" : ""
                }
                key={i}
              />
            ))}
          </div>
          <div className="audit-dates">
            <span>
              Evidence freeze <b>Nov 14</b>
            </span>
            <span>
              Mock audit <b>Nov 18</b>
            </span>
            <span>
              Fieldwork <b>Nov 21–23</b>
            </span>
          </div>
        </section>
        <section className="panel evidence">
          <div className="panel-head">
            <div>
              <div className="kicker">EVIDENCE</div>
              <h2>259 artifacts across 4 frameworks</h2>
            </div>
            <ShieldCheck size={16} />
          </div>
          <div className="evidence-bar">
            <i />
            <i />
            <i />
            <i />
          </div>
          <div className="evidence-grid">
            {[
              ["Collected", 214, "Synced automatically", "teal"],
              ["Pending", 31, "12 due this week", "blue"],
              ["Expired", 9, "Review scheduled", "amber"],
              ["Missing", 5, "Blocks 3 testing campaigns", "pink"],
            ].map(([l, n, d, c]) => (
              <div key={l} className={String(c)}>
                <small>{l}</small>
                <b>{n}</b>
                <span>{d}</span>
              </div>
            ))}
          </div>
          <p className="evidence-note">
            <span className="led amber" /> Next expiry: firewall rule review, in 3 days
          </p>
        </section>
      </div>
      <div className="compliance-bottom">
        <section className="panel checklist">
          <div className="panel-head">
            <div>
              <div className="kicker">CONTROL CHECKLIST</div>
              <h2>SECURE-27 controls</h2>
            </div>
            <div className="segmented">
              {["All", "Needs work", "Passing"].map((f) => (
                <button key={f} aria-pressed={f === filter} onClick={() => setFilter(f)}>
                  {f}
                </button>
              ))}
            </div>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>CONTROL</th>
                  <th>CRITICALITY</th>
                  <th>EVIDENCE</th>
                </tr>
              </thead>
              <tbody>
                {visible.map(([id, n, s, t]) => (
                  <tr key={id}>
                    <td>
                      <span className={controlTone(t!)}>
                        {t === "Collected" ? <Check size={13} /> : <CircleAlert size={13} />}
                      </span>{" "}
                      {id}
                    </td>
                    <td>{n}</td>
                    <td>
                      <span className={"badge " + tone(s!)}>{s}</span>
                    </td>
                    <td>
                      <span className={"badge " + controlTone(t!)}>{t}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {!visible.length && <p className="empty">No controls match these filters.</p>}
          </div>
        </section>
        <section className="panel heatmap">
          <div className="panel-head">
            <div>
              <div className="kicker">CONTROL HEALTH</div>
              <h2>Passing rate by domain</h2>
            </div>
            <span className="minor">12 WEEKS</span>
          </div>
          <div className="heat-rows">
            {heatRows.map((r, i) => (
              <div key={r}>
                <span>{r}</span>
                {heat[i]!.split("").map((v, j) => (
                  <i
                    key={j}
                    className={"heat-" + v}
                    style={{ opacity: 0.52 + ((j * 5 + i * 3) % 9) * 0.052 }}
                    title={`${r} · week ${j + 1}: ${v === "2" ? "Below 80%" : v === "1" ? "88% or higher" : "Near target"}`}
                  />
                ))}
              </div>
            ))}
          </div>
          <div className="heat-legend">
            <span className="pink">
              <i />
              Below 80%
            </span>
            <span>
              <i />
              Near target
            </span>
            <span className="teal">
              <i />
              88%+
            </span>
          </div>
        </section>
      </div>
    </>
  );
}
