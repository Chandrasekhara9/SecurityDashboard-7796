import { DetailDialog } from "./detail-dialog";
import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  Crosshair,
  Pause,
  Play,
  Radio,
  ScanLine,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { nodes, tone, type Severity } from "./data";
import { Gauge, SparkBars, Topology } from "./visuals";

const events = [
  [
    "14:32:07",
    "192.0.2.111",
    "NL",
    "Amsterdam",
    "SQL injection",
    "web-dmz-01",
    "Ingress",
    "Critical",
  ],
  [
    "14:32:07",
    "203.0.113.30",
    "US",
    "Ashburn",
    "Deserialization probe",
    "api-gw-01",
    "Blocked",
    "High",
  ],
  ["14:32:06", "192.0.2.118", "DE", "Frankfurt", "RCE probe", "vpn-gw-01", "Blocked", "High"],
  [
    "14:32:05",
    "198.51.100.182",
    "BR",
    "São Paulo",
    "Token replay",
    "idp-gw-01",
    "Blocked",
    "Critical",
  ],
  [
    "14:32:01",
    "198.51.100.208",
    "SG",
    "Singapore",
    "Bot scraping",
    "portal-web-02",
    "Challenged",
    "Medium",
  ],
  [
    "14:31:58",
    "203.0.113.117",
    "GB",
    "London",
    "Credential stuffing",
    "web-dmz-02",
    "Rate limited",
    "Medium",
  ],
];
const services = [
  ["VPN gateway", "vpn-gw-01", "4,813", 100, "18%"],
  ["Customer portal", "web-dmz-01", "3,961", 82, "42%"],
  ["Mail relay", "mx-dmz-01", "2,118", 44, "6%"],
  ["SSH jump host", "ssh-jump-01", "1,648", 34, "9%"],
  ["Partner API", "api-gw-01", "1,024", 21, "27%"],
  ["Invoice bucket", "bkt-invoices", "744", 15, "64%"],
] as const;

export function Threats({ severity }: { severity: Severity }) {
  const [paused, setPaused] = useState(false),
    [selected, setSelected] = useState<string | null>(null),
    [tick, setTick] = useState(0),
    [activeEvent, setActiveEvent] = useState<string[] | null>(null);
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setTick((v) => v + 1), 15000);
    return () => clearInterval(id);
  }, [paused]);
  const selectedNode = nodes.find((n) => n.key === selected);
  const select = (key: string) => setSelected((v) => (v === key ? null : key));
  const incoming = Array.from({ length: Math.min(tick, 6) }, (_, i) => {
    const step = tick - i;
    const row = [...events[(step - 1) % events.length]!];
    row[0] = new Date(Date.UTC(2026, 11, 7, 14, 32, 8 + step * 15)).toISOString().slice(11, 19);
    return row;
  });
  const filtered = [...incoming, ...events]
    .slice(0, 6)
    .filter((e) => severity === "All" || e[7] === severity);
  return (
    <>
      <div className="page-head">
        <div>
          <div className="eyebrow">
            <span className="led" />
            THREATS <b>/</b> {paused ? "PAUSED" : "LIVE MONITORING"}
          </div>
          <h1>Attack surface under watch</h1>
          <p>
            Velmora Freight <b>·</b> 5 zones <b>·</b> 418 assets <b>·</b> Edge firewall armed
          </p>
        </div>
        <div className="head-actions">
          <span className="control source">
            <Radio size={14} />
            <strong>{44 + (tick % 4)}</strong> active sources
          </span>
          <button aria-pressed={paused} className="control" onClick={() => setPaused((v) => !v)}>
            {paused ? <Play size={13} /> : <Pause size={13} />}{" "}
            {paused ? "Resume stream" : "Pause stream"}
          </button>
        </div>
      </div>
      <div className="threat-top">
        <section className="panel map-panel">
          <div className="map-head">
            <div>
              <div className="kicker teal">
                <span className="led pink" /> LIVE NETWORK TOPOLOGY
              </div>
              <p>
                5 zones <b>·</b> 32 monitored nodes <b>·</b> 1 edge firewall
              </p>
            </div>
            <div className="map-legend">
              <span>
                <i className="legend-pulse" />
                Attack pulse
              </span>
              <span>
                <i className="legend-shield" />
                Shield blocks
              </span>
              <span>
                <i className="legend-sweep" />
                Radar sweep
              </span>
            </div>
          </div>
          <Topology selected={selected} onSelect={select} paused={paused} />
          {selectedNode && (
            <div className="node-pop">
              <div className="kicker teal">ZONE DETAIL</div>
              <strong>{selectedNode.key}</strong>
              <span>
                {selectedNode.count} assets · {selectedNode.status}
              </span>
              <button aria-label="Close zone details" onClick={() => setSelected(null)}>
                ×
              </button>
            </div>
          )}
          <div className="map-foot">
            <div className="zone-pills">
              {[nodes[1]!, nodes[4]!, nodes[3]!, nodes[2]!, nodes[0]!].map((n) => (
                <button
                  className={selected === n.key ? "chosen" : ""}
                  key={n.key}
                  onClick={() => select(n.key)}
                >
                  <i />
                  {n.key} <span>{n.count}</span>
                </button>
              ))}
            </div>
            <span className="map-hint">
              <Crosshair size={12} /> SELECT A ZONE
            </span>
          </div>
        </section>
        <div className="threat-right">
          <section className="panel risk">
            <div className="panel-head">
              <div>
                <div className="kicker">THREAT LEVEL</div>
                <h2>Composite risk, now</h2>
              </div>
              <span className="badge amber">
                <ArrowUpRight size={12} /> +7 IN 1 H
              </span>
            </div>
            <div className="risk-body">
              <Gauge score={70 + (tick % 3)} />
              <div className="drivers">
                <strong>HIGH</strong>
                <span>Top drivers</span>
                {[
                  ["Credential stuffing, portal", "7", 92],
                  ["Probes on invoice bucket", "5", 67],
                  ["VPN password spraying", "3", 37],
                ].map(([label, n, w], i) => (
                  <div className={"driver " + ["pink", "orange", "amber"][i]} key={label}>
                    <div>
                      <span>{label}</span>
                      <em>+{n}</em>
                    </div>
                    <i style={{ width: w + "%" }} />
                  </div>
                ))}
              </div>
            </div>
          </section>
          <div className="metric-grid">
            <section className="panel metric metric-teal">
              <div className="kicker teal">
                <ShieldCheck size={13} /> BLOCKED · 24 H
              </div>
              <div className="metric-number">{(18406 + tick * 3).toLocaleString("en-US")}</div>
              <p>99.8% of inbound attacks</p>
              <div className="spark-label">LAST 24 H</div>
              <SparkBars variant="teal" />
            </section>
            <section className="panel metric metric-pink">
              <div className="kicker pink">
                <Activity size={13} /> ALLOWED · FLAGGED
              </div>
              <div className="metric-number pink">37</div>
              <p className="metric-detail">
                <span>Challenged</span>
                <b>1,286</b>
              </p>
              <p className="metric-detail">
                <span>Quarantined</span>
                <b>412</b>
              </p>
              <div className="spark-label">LAST 24 H</div>
              <SparkBars variant="pink" />
            </section>
          </div>
        </div>
      </div>
      <div className="threat-bottom">
        <section className="panel feed">
          <div className="panel-head">
            <div>
              <div className="kicker">ATTACK FEED</div>
              <h2>Inbound events, newest first</h2>
            </div>
            <span className={"badge " + (paused ? "amber" : "pink")}>
              <span className={"led " + (paused ? "amber" : "pink")} />
              {paused ? "PAUSED" : "STREAMING"}
            </span>
          </div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>TIME (UTC)</th>
                  <th>SOURCE</th>
                  <th>VECTOR</th>
                  <th>TARGET</th>
                  <th>ACTION</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((e) => (
                  <tr
                    key={`${e[0]}-${e[1]}`}
                    className={e[6] === "Ingress" ? "urgent" : ""}
                    onClick={() => setActiveEvent(e)}
                  >
                    <td>{e[0]}</td>
                    <td>
                      <button className="text-button" onClick={() => setActiveEvent(e)}>
                        <i className={"led " + tone(e[7]!)} />
                        {e[1]}
                      </button>
                      <span className="origin">
                        {" "}
                        {e[2]} · {e[3]}
                      </span>
                    </td>
                    <td>{e[4]}</td>
                    <td>{e[5]}</td>
                    <td>
                      <span
                        className={
                          "badge " +
                          (e[6] === "Ingress" ? "pink" : e[6] === "Blocked" ? "teal" : "amber")
                        }
                      >
                        {" "}
                        {e[6]}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="panel targets">
          <div className="panel-head">
            <div>
              <div className="kicker">TOP TARGETED SERVICES</div>
              <h2>Attempts in the last 24 h</h2>
            </div>
            <span className="minor">VS. YESTERDAY</span>
          </div>
          <div className="services">
            {services.map(([name, id, total, width, delta], i) => (
              <div className="service" key={id}>
                <div>
                  <strong>{name}</strong> <small>{id}</small>
                </div>
                <div className="service-bar">
                  <i style={{ width: width + "%", opacity: 1 - i * 0.09 }} />
                </div>
                <b>{total}</b>
                <span className={i === 2 ? "teal" : "pink"}>
                  {i === 2 ? <ArrowDownRight size={11} /> : <ArrowUpRight size={11} />} {delta}
                </span>
              </div>
            ))}
          </div>
        </section>
      </div>
      {activeEvent && (
        <DetailDialog label="Event details" close={() => setActiveEvent(null)}>
          <div className="panel-head">
            <div>
              <div className="kicker">
                <ScanLine size={14} /> DEMO EVENT DETAILS
              </div>
              <h2>{activeEvent[4]}</h2>
            </div>
            <button className="control" onClick={() => setActiveEvent(null)}>
              Close
            </button>
          </div>
          <dl>
            {[
              ["Time (UTC)", activeEvent[0]],
              ["Source", activeEvent[1]],
              ["Location", activeEvent[3]],
              ["Target", activeEvent[5]],
              ["Action", activeEvent[6]],
              ["Severity", activeEvent[7]],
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
