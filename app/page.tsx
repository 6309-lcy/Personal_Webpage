export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* HERO */}
      <section className="pt-24 pb-20 md:pt-32 md:pb-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
            <div className="md:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg-2)] px-3 py-1 text-[11px] tracking-[0.12em] text-[var(--text-3)] mb-8">
                OPEN TO DATA SCIENTIST, DATA ENGINEER & ML ENGINEER ROLES
              </div>

              <h1 className="mb-4 tracking-[-0.035em] leading-none text-[clamp(2.5rem,6vw,4rem)] font-semibold">
                LAM Cheuk Yin<br className="hidden md:block" /> Anson
              </h1>

              <div className="max-w-[640px] text-[17px] leading-relaxed text-[var(--text-2)] mb-10">
                Year 4 double-degree student in Computer Science and Computational Finance at City University of Hong Kong (expected graduation June 2028).
                I turn raw, complex data into actionable insight and reliable systems — from production dashboards and semantic layers to predictive models.
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="#work" className="btn btn-primary text-base px-7 py-3.5">
                  View Selected Work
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
                  alt="LAM Cheuk Yin, Anson" 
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
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">About</div>
          
          <div className="space-y-6 text-[16px] leading-relaxed text-[var(--text-2)]">
            <p>
              I enjoy turning raw, complex data into clear insights and practical tools. Whether it is cleaning multi-source factory logs, building conversational analytics agents, or training time-series models, I focus on accuracy, reproducibility, and systems that other people can actually use.
            </p>
            <p>
              My current work centres on production data products: Looker dashboards, BigQuery + dbt pipelines, semantic layers, and access-controlled conversational agents for business leaders. Previously I have shipped portfolio risk systems with Monte Carlo simulation and live LSTM forecasting applications.
            </p>
            <p>
              I am particularly interested in how neural networks, reinforcement learning, and structured data modelling work together, and in testing hypotheses until the output is both correct and understandable.
            </p>
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-8">Experience</div>

          <div className="space-y-12">
            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analytics Engineering Intern</div>
                <div className="text-sm text-[var(--text-3)]">Current</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Cartier (Richemont Group)</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Maintain and enhance Looker dashboards for multiple business functions, ensuring accuracy and usability for regional stakeholders.</li>
                <li>Develop a conversational analytics agent for managers and team leads, prioritising accuracy through BigQuery (star schema), dbt models, semantic layers, and role-based access control.</li>
                <li>Monitor dashboard health daily with Monte Carlo; document calculation logic and dbt pipelines in GitLab for reproducibility.</li>
                <li>Build regional data products using a Hub-and-Spoke model in collaboration with headquarters.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">Past</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">QP Group Printing Ltd</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Extracted and cleaned a 1.2 million-row, 62-column factory log from MRP, ERP, e-commerce, and WMS systems; validated completeness, consistency, and outliers across production functions, machines, product types, steps, and shifts.</li>
                <li>Established transformation rules for a single source of truth; profiled subgroups and correlations in Jupyter to identify efficiency bottlenecks and deliver labour and machine-capacity recommendations.</li>
                <li>Defined consistent funnel timing metrics (registration to first order) on the company web-sales platform, segmented by store type and cohort.</li>
                <li>Built Power BI dashboards and a reusable notebook for production metrics, exception handling, and rerun rules; collaborated via Git, Jira, and Confluence in an Agile workflow.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">Aug 2025 to Nov 2025</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Sportopia Ltd · Hong Kong</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>Streamlined data retrieval processes across three integrated databases.</li>
                <li>Maintained data integrity through integration and quality checks.</li>
                <li>Amended automated document generation workflows on Lark for client-facing quotations and product catalogues.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-20 md:py-28 border-b border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">Research</div>
          <h2 className="text-2xl tracking-[-0.02em] mb-6">China Mobile Conversational Project</h2>
          <p className="text-[var(--text-2)] leading-relaxed mb-4">
            CityU laboratory collaboration focused on building systematic cross-border data compliance capabilities for China Mobile’s overseas products. Covered Asia-Pacific, Europe, Middle East & Africa, Australia, the Americas, and Belt and Road countries.
          </p>
          <ul className="text-[var(--text-2)] space-y-2 text-[15px] list-disc list-inside">
            <li>Collected country-specific laws, acts, and real cases across business and privacy domains.</li>
            <li>Built a Postgres knowledge base with two-level data entry: raw law documents (level 1) and chunked segments (level 2).</li>
            <li>Implemented retrieval using Reciprocal Rank Fusion for the RAG pipeline.</li>
          </ul>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between mb-12">
            <div>
              <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-2">Selected Work</div>
              <h2 className="tracking-[-0.02em]">Things I have built and shipped</h2>
            </div>
            <a 
              href="https://github.com/6309-lcy" 
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-sm text-[var(--text-2)] hover:text-[var(--text)] underline underline-offset-4"
            >
              All projects on GitHub
            </a>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live Deployed</div>
                  <div className="text-xs px-3 py-1 rounded-full bg-[var(--accent)] text-white">Featured</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Risk Lab: Daily Tail-Risk and Exposure-Limit Monitor</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  Daily monitoring system that backtests S&P 500 Value-at-Risk and Expected Shortfall, applies Kupiec and Christoffersen tests, compares volatility models on five-minute BTC and ETH data, and converts Expected Shortfall into daily exposure limits. Automated twice-daily checks and dashboard deployment with GitHub Actions.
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
                  Open Live Dashboard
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
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live Deployed</div>
                  <div className="text-xs px-3 py-1 rounded-full bg-[var(--accent)] text-white">Featured</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Portfolio Management and Risk Dashboard</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  Interactive Streamlit application for real-time portfolio tracking, allocation visualization, and risk monitoring. Implements Value-at-Risk, Conditional VaR, Sharpe ratio, beta, historical stress testing, and Monte Carlo simulation with 1,000 one-year projections, plus MPT optimization.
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
                  Open Live Demo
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
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Citi Global Markets Challenge – Risk Model</h3>
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  Python risk model for a 30-stock long/short portfolio with 5% position limits, transaction costs and short-borrow fees. Compared block bootstrap and GARCH-t forecasts (5,000 paths) for three-month loss probabilities and drawdowns. Realised +6.40% after costs versus benchmark Portfolio –0.10% (1 May to 31 July 2026).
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
                  View on GitHub (gmc-sharpe-risk)
                </a>
              </div>
            </div>

            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live Deployed</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Stock Prediction with LSTM</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  Two production LSTM models (StandardScaler vs MinMaxScaler) for stock price forecasting. Interactive interface with historical predictions, moving averages, and 7-day forward forecasts.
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
                  Open Live Demo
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
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Crypto Market Research</h3>
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  Python research on crypto funding rates, order-book liquidity, DEX fragmentation, and ghost liquidity. Includes results and reproducible notebooks.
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
            LAM Cheuk Yin, Anson · City University of Hong Kong · Class of 2028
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
