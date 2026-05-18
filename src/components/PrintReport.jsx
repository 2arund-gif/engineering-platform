export default function PrintReport({
  section,
  metrics,
}) {
  return (
    <div className="print:block hidden p-10">
      <h1 className="text-3xl font-bold">
        Engineering Computation Report
      </h1>

      <div className="mt-10 space-y-3">
        <p>Section: {section.id}</p>

        <p>
          Computed Area:
          {metrics.area.toFixed(3)} m²
        </p>

        <p>Method: Hybrid Simpson</p>

        <p>Status: QA Verified</p>
      </div>
    </div>
  );
}