import { useMemo, useState } from 'react'
import raw from '../../data/bank_transactions.csv?raw'
import { parseCsv, pct } from './csv.ts'
import { Bars, Card, Grid, Heat, Page, Trend, type GridRow } from './ui.tsx'

type Tx = {
  id: string
  date: string
  customer: string
  branch: string
  channel: string
  type: string
  amount: number
  month: string
}

const rows: Tx[] = parseCsv(raw).map((row) => ({
  id: row.transaction_id,
  date: row.transaction_date,
  customer: row.customer_id,
  branch: row.branch,
  channel: row.channel,
  type: row.transaction_type,
  amount: Number(row.amount),
  month: row.transaction_date.slice(0, 7),
}))
const branches = ['North', 'West', 'South', 'Central']
const channels = ['ATM', 'Branch', 'Web', 'Mobile']
const types = ['Deposit', 'Payment', 'Withdrawal', 'Transfer']
const months = [...new Set(rows.map((row) => row.month))].sort()
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const fileValue = rows.reduce((sum, row) => sum + row.amount, 0)
const fileAvg = fileValue / rows.length

function shortMoney(value: number) {
  const abs = Math.abs(value)
  if (abs >= 1_000_000) return `$${(value / 1_000_000).toFixed(2)}M`
  if (abs >= 1000) return `$${(value / 1000).toFixed(1)}k`
  return `$${Math.round(value)}`
}
function sum(group: Tx[]) {
  return group.reduce((total, row) => total + row.amount, 0)
}
function monthLabel(key: string) {
  return MONTHS[Number(key.slice(5, 7)) - 1]
}
function vsAvg(current: number, base: number) {
  const delta = ((current - base) / base) * 100
  if (Math.abs(delta) < 0.5) return 'in line with the full-file average'
  return `${Math.abs(delta).toFixed(1)}% ${delta > 0 ? 'above' : 'below'} the full-file average`
}

export default function App() {
  const [branch, setBranch] = useState('All')
  const [channel, setChannel] = useState('All')
  const [type, setType] = useState('All')
  const [month, setMonth] = useState('All')

  const pass = (row: Tx, skip: string) => (
    (skip === 'branch' || branch === 'All' || row.branch === branch) &&
    (skip === 'channel' || channel === 'All' || row.channel === channel) &&
    (skip === 'type' || type === 'All' || row.type === type) &&
    (skip === 'month' || month === 'All' || row.month === month)
  )
  const filtered = useMemo(() => rows.filter((row) => pass(row, '')), [branch, channel, month, type])
  const value = sum(filtered)
  const avg = value / Math.max(filtered.length, 1)
  const customers = new Set(filtered.map((row) => row.customer)).size
  const branchRows = rows.filter((row) => pass(row, 'branch'))
  const channelRows = rows.filter((row) => pass(row, 'channel'))
  const typeRows = rows.filter((row) => pass(row, 'type'))
  const monthRows = rows.filter((row) => pass(row, 'month'))
  const matrixRows = rows.filter((row) => (type === 'All' || row.type === type) && (month === 'All' || row.month === month))
  const byBranch = branches.map((name) => {
    const group = branchRows.filter((row) => row.branch === name)
    return { id: name, label: name, value: sum(group), hint: `${group.length} txns` }
  })
  const byChannel = channels.map((name) => {
    const group = channelRows.filter((row) => row.channel === name)
    return { id: name, label: name, value: sum(group), hint: `${group.length} txns` }
  })
  const byType = types.map((name) => {
    const group = typeRows.filter((row) => row.type === name)
    return { id: name, label: name, value: sum(group), hint: shortMoney(sum(group) / Math.max(group.length, 1)) + ' avg' }
  })
  const byMonth = months.map((name) => {
    const group = monthRows.filter((row) => row.month === name)
    return { id: name, label: monthLabel(name), value: sum(group), hint: `${monthLabel(name)} ${shortMoney(sum(group))}` }
  })
  const maxHeat = Math.max(...branches.flatMap((rowName) => channels.map((colName) => sum(matrixRows.filter((row) => row.branch === rowName && row.channel === colName)))), 1)
  const cells = branches.flatMap((rowName) => channels.map((colName) => {
    const group = matrixRows.filter((row) => row.branch === rowName && row.channel === colName)
    const total = sum(group)
    return { row: rowName, col: colName, text: group.length ? shortMoney(total) : '—', title: `${group.length} transactions, ${shortMoney(total)}`, level: total / maxHeat }
  }))
  const topBranch = [...byBranch].sort((a, b) => b.value - a.value)[0]
  const gridRows: GridRow[] = filtered.map((row) => ({
    id: row.id,
    cells: {
      id: row.id,
      date: row.date,
      customer: row.customer,
      branch: row.branch,
      channel: row.channel,
      type: row.type,
      amount: row.amount.toFixed(2),
    },
    detail: `Transaction ${row.id} on ${row.date}: customer ${row.customer}, ${row.branch} branch, ${row.channel}, ${row.type}, $${row.amount.toFixed(2)}. Synthetic record.`,
  }))
  const pills = [
    branch !== 'All' ? { label: branch, clear: () => setBranch('All') } : null,
    channel !== 'All' ? { label: channel, clear: () => setChannel('All') } : null,
    type !== 'All' ? { label: type, clear: () => setType('All') } : null,
    month !== 'All' ? { label: monthLabel(month), clear: () => setMonth('All') } : null,
  ].filter((item) => item !== null)

  return (
    <Page
      accent="#0c4a6e"
      heat="#b45309"
      eyebrow="Banking analytics"
      title="Branch and channel desk"
      lede="Transaction value by branch, channel, and type. Click a cell or a month and the rest of the page stays on that slice."
      notice="Synthetic demonstration transactions only. This is not a fraud detector, a credit model, or a real bank’s book."
      github="https://github.com/CHITRANGrai/Banking-Financial-Analysis"
      pills={pills}
      onReset={() => { setBranch('All'); setChannel('All'); setType('All'); setMonth('All') }}
      kpis={[
        { label: 'Transactions', value: filtered.length.toLocaleString(), hint: `${pct(filtered.length / rows.length)} of 650` },
        { label: 'Total value', value: shortMoney(value), hint: `${pct(value / fileValue)} of file value` },
        { label: 'Average value', value: `$${avg.toFixed(0)}`, hint: vsAvg(avg, fileAvg) },
        { label: 'Customers', value: customers.toLocaleString(), hint: 'Distinct ids in this slice' },
      ]}
      reading={filtered.length
        ? `This view has ${filtered.length.toLocaleString()} transactions worth ${shortMoney(value)}, average $${avg.toFixed(2)}, ${vsAvg(avg, fileAvg)} of $${fileAvg.toFixed(2)}. ${topBranch ? `${topBranch.label} is the largest branch still open, at ${shortMoney(topBranch.value)} across ${topBranch.hint}.` : ''}`
        : 'No rows match these filters. Clear a pill or reset the view.'}
    >
      <Card title="Branch × channel" hint="Cell size follows transaction value. Click a pair to keep it." wide>
        <Heat
          rowLabels={branches}
          colLabels={channels}
          cells={cells}
          active={branch !== 'All' && channel !== 'All' ? `${branch}|${channel}` : ''}
          onPick={(rowName, colName) => {
            if (branch === rowName && channel === colName) { setBranch('All'); setChannel('All') }
            else { setBranch(rowName); setChannel(colName) }
          }}
        />
      </Card>
      <Card title="Branch" hint="Bar length is total value.">
        <Bars items={byBranch.map((item) => ({ ...item, hint: `${shortMoney(item.value)} · ${item.hint}` }))} active={branch} onPick={setBranch} />
      </Card>
      <Card title="Channel">
        <Bars items={byChannel.map((item) => ({ ...item, hint: `${shortMoney(item.value)} · ${item.hint}` }))} active={channel} onPick={setChannel} />
      </Card>
      <Card title="Transaction type">
        <Bars items={byType.map((item) => ({ ...item, hint: `${shortMoney(item.value)} · ${item.hint}` }))} active={type} onPick={setType} />
      </Card>
      <Card title="Month" hint="Each column is that month’s value inside the other filters.">
        <Trend points={byMonth} active={month} onPick={setMonth} />
      </Card>
      <Card title="Transactions in this view" wide>
        <Grid
          resetKey={pills.map((item) => item.label).join('|') || 'all'}
          columns={[{ key: 'id', label: 'Id' }, { key: 'date', label: 'Date' }, { key: 'customer', label: 'Customer' }, { key: 'branch', label: 'Branch' }, { key: 'channel', label: 'Channel' }, { key: 'type', label: 'Type' }, { key: 'amount', label: 'Amount' }]}
          rows={gridRows}
        />
      </Card>
    </Page>
  )
}
