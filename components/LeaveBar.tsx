// A bar showing where this year's days have gone. The key underneath gives the numbers,
// so it doesn't rely on colour alone.
export default function LeaveBar({
  total,
  taken,
  booked,
  pending,
}: {
  total: number;
  taken: number;
  booked: number;
  pending: number;
}) {
  if (total <= 0) return null;
  const free = Math.max(total - taken - booked, 0);
  const waiting = Math.min(pending, free); // pending days are not deducted until approved
  const parts = [
    { label: "Taken", days: taken, colour: "bg-navy dark:bg-slate-300" },
    { label: "Booked", days: booked, colour: "bg-teal" },
    { label: "Waiting for approval", days: waiting, colour: "bg-amber-400" },
    { label: "Not booked", days: free - waiting, colour: "bg-slate-200 dark:bg-white/15" },
  ];

  return (
    <div className="mt-4">
      <div aria-hidden className="flex h-3 overflow-hidden rounded-full">
        {parts.map((p) => (
          <div key={p.label} className={p.colour} style={{ width: `${(p.days / total) * 100}%` }} />
        ))}
      </div>
      <ul className="mt-2 flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs">
        {parts.map((p) => (
          <li key={p.label} className="flex items-center gap-1">
            <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${p.colour}`} />
            {p.label}: {p.days}
          </li>
        ))}
      </ul>
    </div>
  );
}
