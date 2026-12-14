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
                I’m a fourth-year student at City University of Hong Kong, pursuing a double degree in Computer Science and Computational Finance. I expect to graduate in June 2028.
                At Cartier, I build dashboards and help managers explore their data by asking questions in plain English.
              </div>

              <div className="flex flex-wrap gap-3">
                <a href="#work" className="btn btn-primary text-base px-7 py-3.5">
                  Explore my projects
                </a>
                <a href="#experience" className="btn btn-secondary text-base px-7 py-3.5">
                  My experience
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
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">About</div>
          
          <div className="space-y-6 text-[16px] leading-relaxed text-[var(--text-2)]">
            <p>
              I like questions that sound simple until you look at the data. At a printing company, I wanted to find out where production slowed down. The answer depended on which machine, product and shift I was looking at.
            </p>
            <p>
              At Cartier, I think about how people read the numbers on a dashboard. If two regional teams measure the same thing differently, a comparison can be misleading even when the calculations are correct.
            </p>
            <p>
              I’m also curious about how markets work. Recently, I looked at what happens when a trader tries to buy a million shares in a day. With a fixed schedule and a cap of 10% of each minute’s trading volume, the simulated order went through in full on 958 of 960 days for Apple, and just one of 955 for IBM.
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
                <div className="text-sm text-[var(--text-3)]">Present</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Cartier (Richemont Group)</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>I build and maintain Looker dashboards for regional teams and work with colleagues at headquarters to adapt them to local needs.</li>
                <li>I’m developing a tool that lets managers ask questions about business performance. I use BigQuery and dbt to define the metrics and make sure each person sees only the data they have permission to access.</li>
                <li>I check the dashboards daily with Monte Carlo and document the calculations and data pipelines in GitLab.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">June to August 2026</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">QP Group Printing Ltd</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>I cleaned a factory log with 1.2 million rows and 62 columns, checking for missing records, inconsistent entries and unusual values across production, sales and warehouse systems.</li>
                <li>I compared machines, products and shifts in Jupyter to identify bottlenecks and recommend how to allocate staff and machine time.</li>
                <li>For the online sales team, I measured how long customers took to place their first order after registering and compared the results across store types and customer groups.</li>
                <li>I built Power BI dashboards and a reusable notebook so the team could repeat the analysis and investigate exceptions.</li>
              </ul>
            </div>

            <div>
              <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-x-4 gap-y-1 mb-2">
                <div className="font-semibold text-[17px]">Data Analyst Intern</div>
                <div className="text-sm text-[var(--text-3)]">August to November 2025</div>
              </div>
              <div className="text-[var(--text-2)] mb-3">Sportopia Ltd · Hong Kong</div>
              <ul className="text-[var(--text-2)] space-y-2 text-[15px] pl-1 list-disc list-inside">
                <li>I simplified how the team retrieved records from three connected databases and checked that the records matched across systems.</li>
                <li>I updated the workflows in Lark that generated quotations and product catalogues for clients.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* RESEARCH */}
      <section id="research" className="py-20 md:py-28 border-b border-[var(--border)] bg-[var(--bg-2)]">
        <div className="mx-auto max-w-4xl px-6">
          <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-5">Research</div>
          <h2 className="text-2xl tracking-[-0.02em] mb-6">Finding privacy laws across borders</h2>
          <p className="text-[var(--text-2)] leading-relaxed mb-4">
            How can a team check which privacy rules apply when a product crosses borders? I worked with a CityU research team on a search tool for China Mobile staff who needed to find relevant laws and cases across several markets.
          </p>
          <ul className="text-[var(--text-2)] space-y-2 text-[15px] list-disc list-inside">
            <li>I collected legislation and case studies on data privacy and commercial activity in each market.</li>
            <li>I stored full documents and shorter, searchable passages in PostgreSQL so readers could trace each result back to its source.</li>
            <li>I used Reciprocal Rank Fusion to combine several ranked lists of search results into one.</li>
          </ul>
        </div>
      </section>

      {/* SELECTED WORK */}
      <section id="work" className="py-20 md:py-28 border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex items-end justify-between mb-4">
            <div>
              <div className="uppercase tracking-[0.14em] text-xs text-[var(--text-3)] mb-2">Selected Work</div>
              <h2 className="tracking-[-0.02em]">Trading large orders</h2>
            </div>
            <a 
              href="https://github.com/6309-lcy" 
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:block text-sm text-[var(--text-2)] hover:text-[var(--text)] underline underline-offset-4"
            >
              My GitHub profile
            </a>
          </div>

          <p className="max-w-3xl mb-7 leading-relaxed text-[var(--text-2)]">
            I used five years of minute-by-minute data for Apple, Microsoft and IBM to study how timing and order size affect a trade. I used the first year to set up the models and tested them over the next four, from April 2022 to March 2026.
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <ExecutionStudies />
          </div>

          <h2 className="mt-14 mb-7 tracking-[-0.02em]">Risk, forecasting and markets</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="group card p-7 md:p-8 flex flex-col">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <div className="text-xs px-3 py-1 rounded-full border border-[var(--border)] text-[var(--text-2)]">Live app</div>
                  <div className="text-xs px-3 py-1 rounded-full bg-[var(--accent)] text-white">Featured</div>
                </div>
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Risk Lab</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  I built Risk Lab to check how often losses on the S&P 500 exceeded the model’s estimates and whether those losses clustered. I also compared five volatility models for Bitcoin and Ether and used the results to set daily exposure limits.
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
                  I wanted to see how changing a single holding could affect an entire portfolio. This dashboard lets you explore the mix of assets, replay historical market shocks and compare 1,000 simulated paths over the next year.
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
                  I modelled the risk of a portfolio with long and short positions in 30 stocks. I compared two ways to estimate three-month losses using 5,000 simulations. From May to July 2026, the portfolio gained 6.40% after costs while the benchmark fell 0.10%.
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
                
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Stock price forecasts with LSTM</h3>
                
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  I trained two LSTM models to see whether changing the scale of the input data would affect stock price forecasts. The app lets you compare past predictions with actual prices and explore a seven-day forecast.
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
                <h3 className="text-2xl tracking-[-0.015em] mb-3">Liquidity in crypto markets</h3>
                <p className="text-[var(--text-2)] mb-6 leading-relaxed">
                  How much of the liquidity shown on a crypto exchange is actually available to trade? I explored that question in Python notebooks covering order books, funding rates and how trading activity is split across decentralised exchanges.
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
