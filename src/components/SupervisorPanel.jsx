export default function SupervisorPanel({
  approved,
  onApprove,
}) {
  return (
    <div className="rounded-3xl bg-white border border-slate-200 p-6">
      <h3 className="text-lg font-semibold text-slate-700">
        Supervisor Approval
      </h3>

      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">
            Engineering QA Status
          </p>

          <h2 className="text-2xl font-semibold mt-1">
            {approved ? "APPROVED" : "PENDING"}
          </h2>
        </div>

        <button
          onClick={onApprove}
          className="px-5 py-3 rounded-2xl bg-slate-800 text-white hover:bg-slate-700 transition"
        >
          Approve Section
        </button>
      </div>
    </div>
  );
}