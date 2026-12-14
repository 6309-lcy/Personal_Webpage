import ExecutionStudies from "./components/ExecutionStudies";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* HERO */}
      <section className="pt-24 pb-20 md:pt-32 md:pb-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-2)] px-3 py-1 text-[11px] tracking-[0.12em] text-[var(--text-3)] mb-8">
                OPEN TO ROLES IN DATA SCIENCE, DATA ENGINEERING AND MACHINE LEARNING
              </div>

              <h1 className="mb-4 tracking-[-0.035em] leading-none text-[clamp(2.5rem,6vw,4rem)] font-semibold">
                Anson Lam
              </h1>

              <div className="max-w-[640px] text-[17px] leading-relaxed text-[var(--text-2)] mb-10">
                I am a Data Analytics Engineering Intern at Cartier and a fourth-year student at City University of Hong Kong.
                I expect to complete my double degree in Computer Science and Computational Finance in June 2028.
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="#work" className="btn btn-primary text-base px-7 py-3.5">
                  Selected projects
                </a>
                <a href="#experience" className="btn btn-secondary text-base px-7 py-3.5">
                  Experience
                </a>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="relative aspect-[4/3] md:aspect-auto md:h-[440px] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--bg-3)]">
                <img 
                  src="cheukyin-lam.png" 
                  alt="Anson Lam"
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">Professional profile</div>
          
          <div className="space-y-6 text-[16px] leading-relaxed text-[var(--text-2)]">
            <p>
              My experience spans data engineering and analytics in retail and manufacturing. At Cartier, I work with regional teams and headquarters to define reporting metrics and build dashboards that managers use to assess business performance.
            </p>
            <p>
              At QP Group Printing, I analysed 1.2 million production records to identify bottlenecks and recommend how to allocate staff and machine time across shifts.
            </p>
            <p>
              My independent research focuses on quantitative finance. I use Python to study how market liquidity affects trade execution and to evaluate the reliability of portfolio risk models.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-8">Professional experience</div>

          <div className="space-y-12">
            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analytics Engineering Intern</div>
                <div className="text-sm text-[var(--text-3)]">Present</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Cartier (Richemont Group)</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Develop and maintain Looker dashboards for regional business teams, working with headquarters to adapt reports to local requirements.</li>
                <li>Build a tool that allows managers to query business data in natural language. Use BigQuery and dbt to standardise reporting metrics and manage access by role.</li>
                <li>Monitor data quality daily with Monte Carlo and document dashboard calculations and data pipelines in GitLab.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">June to August 2026</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">QP Group Printing Ltd</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Cleaned and validated a 62-column production dataset, checking for missing records and inconsistencies across production, sales and warehouse systems.</li>
                <li>Compared production times by machine, product and shift in Jupyter to identify capacity constraints and inform staffing recommendations.</li>
                <li>Measured the time from registration to first order by store type and customer group for the online sales team.</li>
                <li>Built Power BI dashboards and a reusable notebook to track production performance and investigate exceptions.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">August to November 2025</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Sportopia Ltd · Hong Kong</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Simplified data retrieval across three connected databases and verified that records matched across systems.</li>
                <li>Updated automated workflows in Lark to generate client quotations and product catalogues.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-20 md:py-28 border-b border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">Research</div>
          <h2 className="text-2xl tracking-[-0.02em] mb-6">Cross-border data privacy research with China Mobile</h2>
          <p className="text-[var(--text-2)] leading-relaxed mb-4">
            As part of a City University of Hong Kong research team, I helped develop a search tool for China Mobile to identify privacy laws and relevant legal cases across its international markets.
          </p>
          <ul className="text-[var(--text-2)] space-y-2 text-[15px] list-disc list-inside">
            <li>Compiled legislation and case studies on commercial activity and data privacy across multiple jurisdictions.</li>
            <li>Built a PostgreSQL database linking searchable passages to the original legal documents so users could verify each result in context.</li>
            <li>Combined search rankings using Reciprocal Rank Fusion to prioritise documents retrieved by multiple search methods.</li>
          </ul>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-2">Selected projects</div>
              <h2 className="tracking-[-0.02em]">Equity trade execution</h2>
            </div>
            <a 
              href="https://github.com/6309-lcy" 
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-sm text-[var(--text-2)] hover:text-[var(--text)] underline underline-offset-4"
            >
              GitHub profile
            </a>
          </div>

          <p className="max-w-3xl mb-7 leading-relaxed text-[var(--text-2)]">
            These studies examine how order timing and size affect execution for Apple, Microsoft and IBM. I used one year of minute-by-minute data to calibrate the models and four years to test them, covering 2,889 stock-day observations from April 2022 to March 2026.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <ExecutionStudies />
          </div>

          <h2 className="mt-14 mb-7 tracking-[-0.02em]">Portfolio risk and market analysis</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live app</div>
                  <div className="text-xs px-3 py-1 rounded-full bg-[var(--accent)] text-white">Featured</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Risk Lab</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  This dashboard tracks how often S&P 500 losses exceed estimated risk limits and whether those events cluster over time. I also compared five volatility models for Bitcoin and Ether to set daily exposure limits.
                </p>

                <div className="flex flex-wrap gap-2 mb-6 text-xs">
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Python</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">VaR / ES</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">GitHub Actions</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Risk Monitoring</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex gap-3">
                <a 
                  href="https://6309-lcy.github.io/risk-lab/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 justify-center"
                >
                  Open dashboard
                </a>
                <a 
                  href="https://github.com/6309-lcy/risk-lab" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1 justify-center"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live app</div>
                  <div className="text-xs px-3 py-1 rounded-full bg-[var(--accent)] text-white">Featured</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Portfolio risk dashboard</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  An interactive dashboard for assessing portfolio allocation and risk. Users can compare holdings, examine performance during past market shocks and review 1,000 simulated outcomes over a one-year horizon.
                </p>

                <div className="flex flex-wrap gap-2 mb-6 text-xs">
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Streamlit</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Python</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">VaR / CVaR</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Monte Carlo</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">yfinance</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex gap-3">
                <a 
                  href="https://portfoliomanagementandriskdashbroadapplication-wqbbck77j8sms65.streamlit.app/" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 justify-center"
                >
                  Open app
                </a>
                <a 
                  href="https://github.com/6309-lcy/Portfolio_Management_and_Risk_dashbroad_Application" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1 justify-center"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Citi Global Markets Challenge</h3>
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  I developed a risk model for a 30-stock long/short portfolio and compared two methods for estimating three-month losses across 5,000 simulations. From May to July 2026, the portfolio returned 6.40% after costs, compared with a 0.10% decline in the benchmark.
                </p>
                <div className="flex flex-wrap gap-2 mb-6 text-xs">
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Python</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">GARCH-t</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Bootstrap</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Risk Monitoring</span>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--border)]">
                <a 
                  href="https://github.com/6309-lcy/gmc-momentum-strategy/tree/gmc-sharpe-risk" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full justify-center"
                >
                  View the risk model on GitHub
                </a>
              </div>
            </div>

            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live app</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Stock price forecasting</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  I trained two long short-term memory (LSTM) models to assess how data scaling affects stock price forecasts. The application compares past predictions with observed prices and provides a seven-day forecast.
                </p>

                <div className="flex flex-wrap gap-2 mb-6 text-xs">
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">TensorFlow Keras</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Streamlit</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Python</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">yfinance</span>
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--border)] flex gap-3">
                <a 
                  href="https://stock-prediction-by-lstm-ntqvmpntpsyeqvtoqy6uud.streamlit.app" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary flex-1 justify-center"
                >
                  Open app
                </a>
                <a 
                  href="https://github.com/6309-lcy/Stock-Prediction-by-LSTM" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary flex-1 justify-center"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Cryptocurrency market liquidity</h3>
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  I analysed order books and funding rates to assess how much quoted liquidity was available for trading. The accompanying Python notebooks also examine how trading activity is distributed across decentralised exchanges.
                </p>
                <div className="flex flex-wrap gap-2 mb-6 text-xs">
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Python</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Crypto</span>
                  <span className="px-3 py-1 rounded bg-[var(--bg-3)] text-[var(--text-2)]">Research</span>
                </div>
              </div>
              <div className="pt-4 border-t border-[var(--border)]">
                <a 
                  href="https://github.com/6309-lcy/crypto-market-research" 
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary w-full justify-center"
                >
                  View on GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[var(--border)] py-14 text-sm">
        <div className="mx-auto max-w-6xl px-6 flex flex-col md:flex-row md:items-center justify-between gap-y-6 text-[var(--text-2)]">
          <div>
            Anson Lam (Cheuk Yin) · City University of Hong Kong · Class of 2028
          </div>
          <div className="flex flex-wrap gap-6">
            <a href="mailto:lcy20050603@gmail.com" className="hover:text-[var(--text)]">Email</a>
            <a href="tel:+85251125796" className="hover:text-[var(--text)]">+852 5112 5796</a>
            <a href="https://github.com/6309-lcy" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a>
            <a href="https://linkedin.com/in/cheuk-yin-lam-374b83337" target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
