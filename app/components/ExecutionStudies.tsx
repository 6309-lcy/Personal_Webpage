const studies = [
  {
    title: "Adaptive VWAP execution",
    finding: "The adaptive schedule reduced average tracking error by 15.5%.",
    result: "I compared four ways to schedule purchases against the market’s volume-weighted average price (VWAP). The average absolute gap was 6.11 basis points with a fixed schedule and 5.16 when the schedule adjusted to trading volume throughout the day.",
    label: "Compare execution schedules",
    columns: ["Schedule", "Mean absolute error", "RMS error"],
    rows: [
      ["Equal time", "8.35", "14.55"],
      ["Fixed", "6.11", "13.08"],
      ["Rolling", "5.40", "11.68"],
      ["Adaptive", "5.16", "13.82"],
    ],
    caption: "Tracking errors in basis points. One basis point equals 0.01%. RMS stands for root mean square.",
    takeaway: "The adaptive schedule had the lowest average absolute error. The rolling schedule, based on the previous 20 trading days, had the lowest root mean square error, a measure that gives greater weight to large deviations. Both estimates assume trades could be completed at the price estimated for each minute.",
  },
  {
    title: "Market impact modelling",
    finding: "Doubling the order size reduced the completion rate from 96.5% to 24.4%.",
    result: "In a simulation, I increased the order size from 5% to 10% of typical daily volume while limiting purchases to 10% of the shares traded each minute. I measured the proportion of orders completed in full by the close.",
    label: "View results by order size",
    columns: ["Order size", "Impact (bp)", "Completed"],
    rows: [
      ["0.25%", "1.78", "100%"],
      ["1%", "3.55", "99.97%"],
      ["2%", "5.01", "99.86%"],
      ["5%", "7.75", "96.47%"],
      ["10%", "9.69", "24.37%"],
    ],
    caption: "Order size is measured against median daily volume over the previous 20 trading days. Impact is the estimated cost on executed shares in basis points (bp).",
    takeaway: "I tested 45 combinations of order size, spread and market impact. The table shows one set of assumptions. Historical volumes determined how many shares could trade each minute. A square-root model estimated the resulting price impact.",
  },
];

export default function ExecutionStudies() {
  return studies.map((study) => (
    <article key={study.title} className="card p-7 md:p-8 flex flex-col min-w-0 self-start w-full">
      <h3 className="text-2xl tracking-[-0.015em] mb-3">{study.title}</h3>
      <p className="font-medium leading-relaxed mb-3">{study.finding}</p>
      <p className="text-[var(--text-2)] leading-relaxed mb-5">{study.result}</p>
      <details className="border-t border-[var(--border)] pt-4">
        <summary className="cursor-pointer text-sm font-semibold hover:underline underline-offset-4">
          {study.label}
        </summary>
        <table className="mt-4 w-full text-right text-sm tabular-nums">
          <caption className="caption-bottom pt-3 text-left text-xs leading-relaxed text-[var(--text-2)]">
            {study.caption}
          </caption>
          <thead>
            <tr>
              {study.columns.map((column) => (
                <th key={column} scope="col" className="py-2 first:text-left">{column}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {study.rows.map(([name, value, comparison]) => (
              <tr key={name} className="border-t border-[var(--border)]">
                <th scope="row" className="py-2 text-left font-normal">{name}</th>
                <td>{value}</td>
                <td>{comparison}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-[var(--text-2)] leading-relaxed">{study.takeaway}</p>
      </details>
    </article>
  ));
}
