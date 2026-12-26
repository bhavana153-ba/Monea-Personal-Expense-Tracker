import { useMemo, useState } from 'react'
import {
  ArrowDownLeft, ArrowUpRight, Bell, ChevronDown, CircleHelp,
  CreditCard, Download, LayoutDashboard, Plus, Search, Settings2, Sparkles,
  Target, Trash2, Wallet, X
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'

type Kind = 'Income' | 'Expense'

type Transaction = {
  id: number
  title: string
  category: string
  date: string
  amount: number
  kind: Kind
}

const initialTransactions: Transaction[] = [
  { id: 1, title: 'Monthly allowance', category: 'Income', date: '2026-12-24', amount: 12000, kind: 'Income' },
  { id: 2, title: 'Groceries & essentials', category: 'Food', date: '2026-12-23', amount: 1450, kind: 'Expense' },
  { id: 3, title: 'Online course', category: 'Education', date: '2026-12-22', amount: 899, kind: 'Expense' },
  { id: 4, title: 'Cafe with friends', category: 'Dining', date: '2026-12-21', amount: 560, kind: 'Expense' },
  { id: 5, title: 'Freelance design', category: 'Income', date: '2026-12-19', amount: 3500, kind: 'Income' },
  { id: 6, title: 'Metro & commute', category: 'Transport', date: '2026-12-18', amount: 420, kind: 'Expense' },
]

const chartData = [
  { month: 'Jul', income: 9500, expenses: 5200 },
  { month: 'Aug', income: 11000, expenses: 6100 },
  { month: 'Sep', income: 10500, expenses: 5700 },
  { month: 'Oct', income: 12500, expenses: 6800 },
  { month: 'Nov', income: 11800, expenses: 6200 },
  { month: 'Dec', income: 15500, expenses: 7200 },
]

const money = (n: number) => '₹' + n.toLocaleString('en-IN')

const categories = [
  'Food', 'Transport', 'Shopping', 'Education',
  'Bills', 'Health', 'Dining', 'Other'
]

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    try {
      const saved = localStorage.getItem('monea-transactions')
      return saved ? JSON.parse(saved) as Transaction[] : initialTransactions
    } catch {
      return initialTransactions
    }
  })

  const [showModal, setShowModal] = useState(false)

  const [activePanel, setActivePanel] = useState<
    'settings' | 'account' | 'notifications' | 'help' | null
  >(null)

  const [kind, setKind] = useState<Kind>('Expense')
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('Food')
  const [amount, setAmount] = useState('')
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10))
  const [query, setQuery] = useState('')
  const [period, setPeriod] = useState('This month')

  const totals = useMemo(
    () => transactions.reduce(
      (a, t) => {
        if (t.kind === 'Income') a.income += t.amount
        else a.expenses += t.amount
        return a
      },
      { income: 0, expenses: 0 }
    ),
    [transactions]
  )

  const filtered = transactions.filter(t =>
    `${t.title} ${t.category}`.toLowerCase().includes(query.toLowerCase())
  )

  const addTransaction = (e: React.FormEvent) => {
    e.preventDefault()

    const value = Number(amount)

    if (!title.trim() || !value || value <= 0) return

    const next = [
      {
        id: Date.now(),
        title: title.trim(),
        category: kind === 'Income' ? 'Income' : category,
        date,
        amount: value,
        kind
      },
      ...transactions
    ]

    setTransactions(next)
    localStorage.setItem('monea-transactions', JSON.stringify(next))

    setTitle('')
    setAmount('')
    setShowModal(false)
  }

  const removeTransaction = (id: number) => {
    const next = transactions.filter(t => t.id !== id)

    setTransactions(next)
    localStorage.setItem('monea-transactions', JSON.stringify(next))
  }

  const exportCsv = () => {
    const rows = [
      ['Title', 'Category', 'Date', 'Type', 'Amount'],
      ...transactions.map(t => [
        t.title,
        t.category,
        t.date,
        t.kind,
        String(t.amount)
      ])
    ]

    const csv = rows.map(r =>
      r.map(v => `"${v.replace(/"/g, '""')}"`).join(',')
    ).join('\n')

    const url = URL.createObjectURL(
      new Blob([csv], { type: 'text/csv' })
    )

    const a = document.createElement('a')
    a.href = url
    a.download = 'monea-transactions.csv'
    a.click()

    URL.revokeObjectURL(url)
  }

  return (
    <div className="app-shell">

      <aside className="sidebar">

        <a className="brand" href="#">
          <span className="brand-mark"><Wallet size={19} /></span>
          <span>monea<span className="brand-dot">.</span></span>
        </a>

        <div className="workspace-label">WORKSPACE</div>

        <nav>
          <a className="nav-item active" href="#">
            <LayoutDashboard size={18} /> Overview
          </a>

          <a className="nav-item" href="#transactions">
            <CreditCard size={18} /> Transactions
          </a>

          <a className="nav-item" href="#budgets">
            <Target size={18} /> Budgets
          </a>
        </nav>

        <div className="sidebar-bottom">

          <div className="upgrade-card">
            <div className="upgrade-icon"><Sparkles size={17} /></div>
            <strong>Your money, in focus.</strong>
            <p>Small steps today make brighter goals tomorrow.</p>
          </div>

          <button
            className="nav-item nav-button"
            onClick={() => setActivePanel('settings')}
          >
            <Settings2 size={18} /> Settings
          </button>

          <div className="profile">
            <div className="avatar">M</div>
            <div>
              <strong>Personal Account</strong>
              <small>Personal workspace</small>
            </div>
            <ChevronDown size={15} />
          </div>

        </div>
      </aside>

      <main className="main">

        <header className="topbar">

          <div className="breadcrumb">
            Workspace <span>/</span> <b>Overview</b>
          </div>

          <div className="top-actions">

            <button
              className="icon-button"
              aria-label="Help"
              title="Help"
              onClick={() => setActivePanel('help')}
            >
              <CircleHelp size={18} />
            </button>

            <button
              className="icon-button"
              aria-label="Notifications"
              title="Notifications"
              onClick={() => setActivePanel('notifications')}
            >
              <Bell size={18} /><i />
            </button>

            <button
              className="top-avatar profile-trigger"
              title="Account"
              onClick={() => setActivePanel('account')}
            >
              M
            </button>

          </div>
        </header>

        <div className="content">

          <section className="welcome-row">

            <div>
              <div className="eyebrow">
                <span /> YOUR FINANCIAL SNAPSHOT
              </div>

              <h1>Welcome back! <span>✦</span></h1>

              <p>Here's what's happening with your money.</p>
            </div>

            <button
              className="primary-btn"
              onClick={() => setShowModal(true)}
            >
              <Plus size={17} /> Add transaction
            </button>

          </section>

          <section className="stats-grid">

            <article className="stat-card balance-card">

              <div className="stat-top">
                <span>Total balance</span>
                <span className="stat-icon lavender">
                  <Wallet size={18} />
                </span>
              </div>

              <div className="stat-value">
                {money(totals.income - totals.expenses)}
              </div>

              <div className="stat-foot">
                <span className="positive">
                  <ArrowUpRight size={14} /> Live total
                </span>
                <span>Across all records</span>
              </div>

              <div className="balance-decoration" />

            </article>

            <article className="stat-card">

              <div className="stat-top">
                <span>Total income</span>
                <span className="stat-icon mint">
                  <ArrowDownLeft size={18} />
                </span>
              </div>

              <div className="stat-value">{money(totals.income)}</div>

              <div className="stat-foot">
                <span className="positive">↗ Money in</span>
                <span>Recorded income</span>
              </div>

            </article>

            <article className="stat-card">

              <div className="stat-top">
                <span>Total expenses</span>
                <span className="stat-icon peach">
                  <ArrowUpRight size={18} />
                </span>
              </div>

              <div className="stat-value">{money(totals.expenses)}</div>

              <div className="stat-foot">
                <span className="muted">↗ Money out</span>
                <span>Recorded spending</span>
              </div>

            </article>

          </section>

          <section className="dashboard-grid">

            <article className="panel chart-panel">

              <div className="panel-heading">

                <div>
                  <h2>Cash flow</h2>
                  <p>Income vs. expenses over time</p>
                </div>

                <button
                  className="select-button"
                  onClick={() =>
                    setPeriod(
                      period === 'This month'
                        ? 'Last 6 months'
                        : 'This month'
                    )
                  }
                >
                  {period}<ChevronDown size={15} />
                </button>

              </div>

              <div className="chart-legend">
                <span><i className="legend-income" /> Income</span>
                <span><i className="legend-expense" /> Expenses</span>
              </div>

              <div className="chart">

                <ResponsiveContainer width="100%" height="100%">

                  <AreaChart
                    data={chartData}
                    margin={{ top: 8, right: 8, left: -18, bottom: 0 }}
                  >

                    <defs>

                      <linearGradient
                        id="incomeFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#8c7cf0" stopOpacity={0.2} />
                        <stop offset="95%" stopColor="#8c7cf0" stopOpacity={0} />
                      </linearGradient>

                      <linearGradient
                        id="expenseFill"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop offset="0%" stopColor="#f0aa91" stopOpacity={0.18} />
                        <stop offset="95%" stopColor="#f0aa91" stopOpacity={0} />
                      </linearGradient>

                    </defs>

                    <CartesianGrid
                      stroke="#eeedf1"
                      strokeDasharray="3 5"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="month"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9694a1', fontSize: 11 }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#9694a1', fontSize: 10 }}
                      tickFormatter={v => `${v / 1000}k`}
                    />

                    <Tooltip
                      formatter={(v) => money(Number(v))}
                      contentStyle={{
                        border: '1px solid #eeedf1',
                        borderRadius: 12,
                        fontSize: 12
                      }}
                    />

                    <Area
                      type="monotone"
                      dataKey="income"
                      stroke="#8c7cf0"
                      strokeWidth={2.5}
                      fill="url(#incomeFill)"
                    />

                    <Area
                      type="monotone"
                      dataKey="expenses"
                      stroke="#efa88e"
                      strokeWidth={2.5}
                      fill="url(#expenseFill)"
                    />

                  </AreaChart>

                </ResponsiveContainer>

              </div>

            </article>

            <article className="panel budget-panel" id="budgets">

              <div className="panel-heading">

                <div>
                  <h2>Spending snapshot</h2>
                  <p>A quick look at your balance</p>
                </div>

                <span className="round-icon">
                  <Target size={17} />
                </span>

              </div>

              <div className="donut-wrap">

                <div className="donut">
                  <div>
                    <strong>
                      {totals.income
                        ? Math.round(totals.expenses / totals.income * 100)
                        : 0}%
                    </strong>
                    <small>spent</small>
                  </div>
                </div>

              </div>

              <div className="budget-summary">

                <div>
                  <span><i className="dot-purple" /> Income</span>
                  <b>{money(totals.income)}</b>
                </div>

                <div>
                  <span><i className="dot-peach" /> Expenses</span>
                  <b>{money(totals.expenses)}</b>
                </div>

              </div>

              <div className="budget-note">
                <Sparkles size={15} />
                Keep tracking to understand your spending habits.
              </div>

            </article>

          </section>

          <section className="panel transactions-panel" id="transactions">

            <div className="panel-heading transactions-heading">

              <div>
                <h2>Recent transactions</h2>
                <p>Your latest money movements</p>
              </div>

              <div className="transaction-tools">

                <label className="search-box">
                  <Search size={15} />
                  <input
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    placeholder="Search transactions"
                  />
                </label>

                <button className="export-btn" onClick={exportCsv}>
                  <Download size={15} /> Export
                </button>

              </div>

            </div>

            <div className="table-wrap">

              <table>

                <thead>
                  <tr>
                    <th>TRANSACTION</th>
                    <th>CATEGORY</th>
                    <th>DATE</th>
                    <th>AMOUNT</th>
                    <th />
                  </tr>
                </thead>

                <tbody>

                  {filtered.map(t => (

                    <tr key={t.id}>

                      <td>
                        <div className="transaction-name">

                          <span
                            className={`transaction-icon ${
                              t.kind === 'Income'
                                ? 'income-icon'
                                : 'expense-icon'
                            }`}
                          >
                            {t.kind === 'Income'
                              ? <ArrowDownLeft size={16} />
                              : <ArrowUpRight size={16} />}
                          </span>

                          <strong>{t.title}</strong>

                        </div>
                      </td>

                      <td>
                        <span className="category-pill">{t.category}</span>
                      </td>

                      <td className="date-cell">
                        {new Date(`${t.date}T00:00:00`).toLocaleDateString(
                          'en-IN',
                          {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          }
                        )}
                      </td>

                      <td
                        className={
                          t.kind === 'Income'
                            ? 'amount-income'
                            : 'amount-expense'
                        }
                      >
                        {t.kind === 'Income' ? '+' : '−'}{money(t.amount)}
                      </td>

                      <td>
                        <button
                          className="delete-btn"
                          title="Delete transaction"
                          onClick={() => removeTransaction(t.id)}
                        >
                          <Trash2 size={15} />
                        </button>
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

              {filtered.length === 0 && (
                <div className="empty-state">
                  No transactions found. Try another search or add a transaction.
                </div>
              )}

            </div>

          </section>

          <footer>
            Made with care for mindful money habits <span>✦</span>
            <small>Monea · Personal Expense Tracker</small>
          </footer>

        </div>

      </main>

      {showModal && (

        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setShowModal(false)
          }}
        >

          <form className="modal" onSubmit={addTransaction}>

            <div className="modal-head">

              <div>
                <span className="eyebrow">NEW RECORD</span>
                <h2>Add transaction</h2>
              </div>

              <button
                type="button"
                className="icon-button"
                onClick={() => setShowModal(false)}
              >
                <X size={19} />
              </button>

            </div>

            <div className="type-toggle">

              <button
                type="button"
                className={kind === 'Expense' ? 'chosen' : ''}
                onClick={() => setKind('Expense')}
              >
                Expense
              </button>

              <button
                type="button"
                className={kind === 'Income' ? 'chosen' : ''}
                onClick={() => setKind('Income')}
              >
                Income
              </button>

            </div>

            <label className="field-label">
              Description
              <input
                required
                value={title}
                onChange={e => setTitle(e.target.value)}
                placeholder="e.g. Lunch with friends"
              />
            </label>

            <div className="form-row">

              <label className="field-label">
                Amount (₹)
                <input
                  required
                  min="1"
                  type="number"
                  value={amount}
                  onChange={e => setAmount(e.target.value)}
                  placeholder="0"
                />
              </label>

              <label className="field-label">
                Date
                <input
                  required
                  type="date"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                />
              </label>

            </div>

            {kind === 'Expense' && (

              <label className="field-label">
                Category
                <select
                  value={category}
                  onChange={e => setCategory(e.target.value)}
                >
                  {categories.map(c => <option key={c}>{c}</option>)}
                </select>
              </label>

            )}

            <button className="primary-btn modal-submit" type="submit">
              <Plus size={17} /> Save transaction
            </button>

          </form>

        </div>

      )}

      {activePanel && (

        <div
          className="modal-backdrop"
          onMouseDown={e => {
            if (e.target === e.currentTarget) setActivePanel(null)
          }}
        >

          <section className="modal utility-modal">

            <div className="modal-head">

              <div>
                <span className="eyebrow">MONEA · YOUR SPACE</span>

                <h2>
                  {activePanel === 'settings'
                    ? 'Settings'
                    : activePanel === 'account'
                      ? 'Your account'
                      : activePanel === 'notifications'
                        ? 'Notifications'
                        : 'Help & support'}
                </h2>

              </div>

              <button
                type="button"
                className="icon-button"
                onClick={() => setActivePanel(null)}
              >
                <X size={19} />
              </button>

            </div>

            {activePanel === 'settings' && (
              <>
                <p className="utility-copy">
                  Your Monea dashboard settings.
                </p>

                <div className="account-card">
                  <div className="account-avatar">M</div>
                  <div>
                    <strong>Personal Account</strong>
                    <small>Monea workspace</small>
                  </div>
                </div>

                <p className="utility-copy">
                  Your transaction records are saved in this browser.
                </p>
              </>
            )}

            {activePanel === 'account' && (
              <>
                <div className="account-card">
                  <div className="account-avatar">M</div>
                  <div>
                    <strong>Personal Account</strong>
                    <small>Personal workspace</small>
                  </div>
                </div>

                <p className="utility-copy">
                  This portfolio demo has no online login or cloud account yet.
                  Your records stay in this browser.
                </p>
              </>
            )}

            {activePanel === 'notifications' && (
              <>
                <div className="notice-item">

                  <span className="notice-dot" />

                  <div>
                    <strong>Welcome to Monea</strong>
                    <p>
                      Your dashboard is ready. Add transactions to keep your
                      records up to date.
                    </p>
                    <small>Just now</small>
                  </div>

                </div>

                <div className="notice-item">

                  <span className="notice-dot soft" />

                  <div>
                    <strong>Data stays on this device</strong>
                    <p>
                      Your transactions are stored in this browser using localStorage.
                    </p>
                    <small>Privacy note</small>
                  </div>

                </div>
              </>
            )}

            {activePanel === 'help' && (
              <>
                <p className="utility-copy">
                  A quick guide to using Monea.
                </p>

                <div className="help-row">
                  <b>01</b>
                  <span>
                    <strong>Add a transaction</strong>
                    <small>
                      Use the purple button to record income or an expense.
                    </small>
                  </span>
                </div>

                <div className="help-row">
                  <b>02</b>
                  <span>
                    <strong>Find a record</strong>
                    <small>
                      Search by transaction title or category.
                    </small>
                  </span>
                </div>

                <div className="help-row">
                  <b>03</b>
                  <span>
                    <strong>Keep a backup</strong>
                    <small>
                      Choose Export to download your transactions as a CSV file.
                    </small>
                  </span>
                </div>
              </>
            )}

          </section>

        </div>

      )}

    </div>
  )
}