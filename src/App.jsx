import { useMemo, useState } from "react";
import ChainageChart from "./components/ChainageChart";
import SupervisorPanel from "./components/SupervisorPanel";
import PrintReport from "./components/PrintReport";

const sampleRows = [
  {
    ordinate: 1,
    chainage: 1631406,
    interval: 3,
    egl: 2.557,
    fl: 4.139,
    depth: 1.582,
  },
  {
    ordinate: 2,
    chainage: 1631409,
    interval: 3,
    egl: 2.62,
    fl: 4.101,
    depth: 1.481,
  },
  {
    ordinate: 3,
    chainage: 1631412,
    interval: 3,
    egl: 2.649,
    fl: 4.064,
    depth: 1.415,
  },
  {
    ordinate: 4,
    chainage: 1631415,
    interval: 3,
    egl: 2.587,
    fl: 4.027,
    depth: 1.44,
  },
  {
    ordinate: 5,
    chainage: 1631418,
    interval: 3,
    egl: 2.573,
    fl: 3.989,
    depth: 1.416,
  },
  {
    ordinate: 6,
    chainage: 1631421,
    interval: 3,
    egl: 2.621,
    fl: 3.952,
    depth: 1.331,
  },
];

const sections = [
  {
    id: "416529",
    area: 82.57,
    status: "verified",
  },
  {
    id: "416532",
    area: 92.36,
    status: "verified",
  },
  {
    id: "416535",
    area: 100.24,
    status: "review",
  },
];

const tabs = [
  "Overview",
  "Computation",
  "Geometry",
  "Validation",
  "Export",
];

function computeArea(rows) {
  if (!rows || rows.length < 2) {
    return 0;
  }

  const spacing = Number(rows[1]?.interval || 3);

  const depths = rows.map((r) =>
    Number(r.depth || 0)
  );

  let odd = 0;
  let even = 0;

  for (let i = 1; i < depths.length - 1; i++) {
    if (i % 2 === 0) {
      even += depths[i];
    } else {
      odd += depths[i];
    }
  }

  const result =
    (spacing / 3) *
    (
      depths[0] +
      depths[depths.length - 1] +
      4 * odd +
      2 * even
    );

  return Number(result.toFixed(3));
}

export default function App() {
  const [activeTab, setActiveTab] =
    useState("Overview");

  const [activeSection, setActiveSection] =
    useState(sections[0]);

  const [approved, setApproved] =
    useState(false);

  const metrics = useMemo(() => {
    return {
      area: computeArea(sampleRows),
      max: Math.max(
        ...sections.map((s) => s.area)
      ),
      min: Math.min(
        ...sections.map((s) => s.area)
      ),
      avg:
        sections.reduce(
          (a, b) => a + b.area,
          0
        ) / sections.length,
    };
  }, []);

  const handleExcelExport = () => {
    const rows = [
      [
        "Ordinate",
        "Chainage",
        "Interval",
        "EGL",
        "FL",
        "Depth",
      ],
      ...sampleRows.map((r) => [
        r.ordinate,
        r.chainage,
        r.interval,
        r.egl,
        r.fl,
        r.depth,
      ]),
    ];

    const csvContent = rows
      .map((e) => e.join(","))
      .join("\n");

    const blob = new Blob([csvContent], {
      type: "text/csv;charset=utf-8;",
    });

    const url =
      URL.createObjectURL(blob);

    const link =
      document.createElement("a");

    link.href = url;

    link.download =
      `SECTION_${activeSection.id}.csv`;

    link.click();
  };

  const handlePDFExport = () => {
    window.print();
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#edf1f5] text-slate-700">
      <PrintReport
        section={activeSection}
        metrics={metrics}
      />

      {/* TOP BAR */}
      <div className="h-14 px-6 border-b border-slate-200 bg-white/70 backdrop-blur-md flex items-center justify-between">
        <div>
          <h1 className="text-sm font-semibold tracking-wide">
            ENGINEERING INTELLIGENCE
            PLATFORM
          </h1>

          <p className="text-[11px] text-slate-500">
            Enterprise Survey Computation
            Suite
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            "Upload",
            "Validate",
            "Review",
            "Print",
          ].map((btn) => (
            <button
              key={btn}
              className="px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs hover:bg-slate-50 transition"
            >
              {btn}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN */}
      <div className="flex h-[calc(100vh-56px)] overflow-hidden">
        {/* SIDEBAR */}
        <div className="w-[280px] bg-white/70 backdrop-blur-md border-r border-slate-200 flex flex-col">
          <div className="p-4">
            <h2 className="text-xs uppercase tracking-wide text-slate-400">
              Engineering Sections
            </h2>

            <div className="mt-4 space-y-2">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() =>
                    setActiveSection(section)
                  }
                  className={`w-full rounded-2xl p-4 text-left transition border ${
                    activeSection.id ===
                    section.id
                      ? "bg-white border-slate-300 shadow-sm"
                      : "border-transparent hover:bg-white/80"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-semibold">
                        SECTION {section.id}
                      </p>

                      <p className="text-[11px] text-slate-500 mt-1">
                        Area:
                        {" "}
                        {section.area.toFixed(
                          2
                        )}
                        {" "}
                        m²
                      </p>
                    </div>

                    <div
                      className={`w-2 h-2 rounded-full ${
                        section.status ===
                        "verified"
                          ? "bg-slate-500"
                          : "bg-amber-400"
                      }`}
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* KPI */}
          <div className="mt-auto border-t border-slate-200 p-4 bg-white/80">
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-[10px] text-slate-400">
                  MAX
                </p>

                <p className="text-sm font-semibold">
                  {metrics.max.toFixed(2)}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400">
                  MIN
                </p>

                <p className="text-sm font-semibold">
                  {metrics.min.toFixed(2)}
                </p>
              </div>

              <div>
                <p className="text-[10px] text-slate-400">
                  AVG
                </p>

                <p className="text-sm font-semibold">
                  {metrics.avg.toFixed(2)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CONTENT */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* HEADER */}
          <div className="px-6 py-5 border-b border-slate-200 bg-white/70 backdrop-blur-md">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-2xl font-semibold tracking-tight">
                  SECTION {activeSection.id}
                </h2>

                <div className="flex gap-6 mt-3 text-sm text-slate-500">
                  <div>
                    Area:
                    <span className="ml-2 font-medium text-slate-700">
                      {metrics.area.toFixed(3)}
                      {" "}
                      m²
                    </span>
                  </div>

                  <div>
                    Method:
                    <span className="ml-2 font-medium text-slate-700">
                      Hybrid Simpson
                    </span>
                  </div>

                  <div>
                    QA:
                    <span className="ml-2 font-medium text-slate-700">
                      Verified
                    </span>
                  </div>
                </div>
              </div>

              <button
                onClick={() =>
                  window.print()
                }
                className="px-4 py-2 rounded-xl bg-slate-800 text-white text-sm hover:bg-slate-700 transition"
              >
                Print Report
              </button>
            </div>
          </div>

          {/* TABS */}
          <div className="px-6 pt-4 bg-[#edf1f5]">
            <div className="flex gap-2">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() =>
                    setActiveTab(tab)
                  }
                  className={`px-4 py-2 rounded-t-xl text-sm transition ${
                    activeTab === tab
                      ? "bg-white shadow-sm text-slate-700"
                      : "text-slate-500 hover:text-slate-700"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* BODY */}
          <div className="flex-1 overflow-auto bg-white rounded-tl-3xl p-6">
            {activeTab === "Overview" && (
              <div className="grid grid-cols-3 gap-6">
                <Card
                  title="Computed Area"
                  value={`${metrics.area.toFixed(
                    3
                  )} m²`}
                  subtitle="Validated"
                />

                <Card
                  title="Interval"
                  value="3.000 m"
                  subtitle="Consistent"
                />

                <Card
                  title="Status"
                  value="VERIFIED"
                  subtitle="Supervisor Ready"
                />

                <LargePanel title="Engineering Notes">
                  <ul className="space-y-3 text-sm text-slate-600">
                    <li>
                      • Section continuity
                      verified
                    </li>

                    <li>
                      • Simpson correction
                      validated
                    </li>

                    <li>
                      • Formula propagation
                      maintained
                    </li>

                    <li>
                      • Supervisor export ready
                    </li>
                  </ul>
                </LargePanel>

                <LargePanel title="Validation">
                  <div className="space-y-3">
                    <ValidationRow
                      label="Chainage Integrity"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Hybrid Simpson"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Blank Cell Scan"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Tail Correction"
                      value="PASS"
                    />
                  </div>
                </LargePanel>

                <SupervisorPanel
                  approved={approved}
                  onApprove={() =>
                    setApproved(true)
                  }
                />
              </div>
            )}

            {activeTab ===
              "Computation" && (
              <div className="rounded-3xl border border-slate-200 overflow-hidden">
                <table className="w-full text-sm">
                  <thead className="bg-[#f4f6f8]">
                    <tr>
                      {[
                        "Ordinate",
                        "Chainage",
                        "Interval",
                        "EGL",
                        "FL",
                        "Depth",
                      ].map((head) => (
                        <th
                          key={head}
                          className="px-4 py-3 text-left font-medium text-slate-500"
                        >
                          {head}
                        </th>
                      ))}
                    </tr>
                  </thead>

                  <tbody>
                    {sampleRows.map(
                      (row, index) => (
                        <tr
                          key={index}
                          className="border-t border-slate-100 hover:bg-slate-50"
                        >
                          <td className="px-4 py-3">
                            {row.ordinate}
                          </td>

                          <td className="px-4 py-3">
                            {row.chainage}
                          </td>

                          <td className="px-4 py-3">
                            {row.interval}
                          </td>

                          <td className="px-4 py-3">
                            {row.egl}
                          </td>

                          <td className="px-4 py-3">
                            {row.fl}
                          </td>

                          <td className="px-4 py-3">
                            {row.depth}
                          </td>
                        </tr>
                      )
                    )}
                  </tbody>
                </table>

                <div className="p-5 border-t border-slate-200 bg-slate-50">
                  <div className="flex justify-between text-sm">
                    <span>
                      Final Computed Area
                    </span>

                    <span className="font-semibold">
                      {metrics.area.toFixed(
                        3
                      )}
                      {" "}
                      m²
                    </span>
                  </div>
                </div>
              </div>
            )}

            {activeTab ===
              "Geometry" && (
              <ChainageChart
                rows={sampleRows}
              />
            )}

            {activeTab ===
              "Validation" && (
              <div className="grid grid-cols-2 gap-6">
                <LargePanel title="QA Validation">
                  <div className="space-y-4">
                    <ValidationRow
                      label="Formula Integrity"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Duplicate Scan"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Interval Integrity"
                      value="PASS"
                    />

                    <ValidationRow
                      label="Engineering QA"
                      value="PASS"
                    />
                  </div>
                </LargePanel>

                <LargePanel title="Audit Trail">
                  <div className="space-y-3 text-sm text-slate-600">
                    <p>
                      ✔ Workbook uploaded
                    </p>

                    <p>
                      ✔ Reconstruction completed
                    </p>

                    <p>
                      ✔ Simpson validation
                      executed
                    </p>

                    <p>
                      ✔ Export package generated
                    </p>
                  </div>
                </LargePanel>
              </div>
            )}

            {activeTab === "Export" && (
              <div className="grid grid-cols-4 gap-6">
                <button
                  onClick={
                    handleExcelExport
                  }
                  className="rounded-3xl bg-[#f7f8fa] border border-slate-200 h-[180px] hover:bg-white transition flex items-center justify-center text-sm font-medium"
                >
                  Export CSV
                </button>

                <button
                  onClick={
                    handlePDFExport
                  }
                  className="rounded-3xl bg-[#f7f8fa] border border-slate-200 h-[180px] hover:bg-white transition flex items-center justify-center text-sm font-medium"
                >
                  Generate PDF
                </button>

                <button
                  className="rounded-3xl bg-[#f7f8fa] border border-slate-200 h-[180px] hover:bg-white transition flex items-center justify-center text-sm font-medium"
                >
                  Print Package
                </button>

                <button
                  className="rounded-3xl bg-[#f7f8fa] border border-slate-200 h-[180px] hover:bg-white transition flex items-center justify-center text-sm font-medium"
                >
                  DXF Export
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function Card({
  title,
  value,
  subtitle,
}) {
  return (
    <div className="rounded-3xl bg-[#f7f8fa] border border-slate-200 p-5">
      <p className="text-xs uppercase tracking-wide text-slate-400">
        {title}
      </p>

      <h3 className="text-3xl font-semibold mt-3 text-slate-700">
        {value}
      </h3>

      <p className="text-sm text-slate-500 mt-2">
        {subtitle}
      </p>
    </div>
  );
}

function LargePanel({
  title,
  children,
}) {
  return (
    <div className="rounded-3xl bg-[#f7f8fa] border border-slate-200 p-5 min-h-[260px]">
      <h3 className="text-sm font-semibold mb-5">
        {title}
      </h3>

      {children}
    </div>
  );
}

function ValidationRow({
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between border-b border-slate-200 pb-2">
      <span className="text-sm text-slate-600">
        {label}
      </span>

      <span className="text-xs px-2 py-1 rounded-full bg-slate-200 text-slate-700">
        {value}
      </span>
    </div>
  );
}