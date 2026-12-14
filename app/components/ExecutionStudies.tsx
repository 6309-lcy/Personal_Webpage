const studies = [
  {
    title: "Adaptive VWAP execution",
    question: "Can a buyer stay closer to the market’s average price by adjusting the schedule as trades come in?",
    result: "I tested four ways to spread a purchase across the day. When I adjusted the schedule as trading unfolded, the average absolute gap from the market’s volume-weighted average price (VWAP) fell by 15.5% compared with a fixed schedule.",
    label: "Compare the four schedules",
    columns: ["Schedule", "Mean absolute error", "RMS error"],
    rows: [
      ["Equal time", "8.35", "14.55"],
      ["Fixed", "6.11", "13.08"],
      ["Rolling", "5.40", "11.68"],
      ["Adaptive", "5.16", "13.82"],
    ],
    caption: "Absolute and root mean square (RMS) errors in basis points. One basis point is 0.01%.",
    takeaway: "The adaptive schedule was closest on average. The rolling schedule, based on the previous 20 trading days, did better when I gave larger misses more weight. This comparison assumes orders could fill at the estimated price for each minute.",
  },
  {
    title: "Market impact modelling",
    question: "How large can an order get before it becomes hard to finish by the closing bell?",
    result: "I limited each simulated purchase to 10% of the shares traded that minute. When I doubled the order from 5% to 10% of typical daily volume, the share of orders completed by the close fell from 96.5% to 24.4%.",
    label: "See the effect of order size",
    columns: ["Order size", "Impact (bp)", "Completed"],
    rows: [
      ["0.25%", "1.78", "100%"],
      ["1%", "3.55", "99.97%"],
      ["2%", "5.01", "99.86%"],
      ["5%", "7.75", "96.47%"],
      ["10%", "9.69", "24.37%"],
    ],
    caption: "Order size is a share of the previous 20 trading days’ median volume. Impact is the estimated cost on filled shares in basis points (bp).",
    takeaway: "I tested 45 combinations of order size, spread and market impact. The table shows one set of assumptions. I used historical volumes to simulate fills and a square-root model to estimate how much the trades might move prices.",
  },
];

export default function ExecutionStudies() {
  return studies.map((study) => (
    <article key={study.title} className="card p-7 md:p-8 flex flex-col min-w-0 self-start w-full">
      <h3 className="text-2xl tracking-[-0.015em] mb-3">{study.title}</h3>
      <p className="font-medium leading-relaxed mb-3">{study.question}</p>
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
