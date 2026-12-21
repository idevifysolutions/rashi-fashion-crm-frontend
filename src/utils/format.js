const money = (n) => '₹' + Number(n).toLocaleString('en-IN', { maximumFractionDigits: 2 })
const pct = (n, d) => (d ? ((100 * n) / d).toFixed(1) + '%' : '—')
const grade = (y) => (y >= 5 ? 'A' : y >= 2 ? 'B' : 'C')
const sum = (rows, k) => rows.reduce((s, r) => s + r[k], 0)
const indian = (d) => new Date(new Date(d).getTime() + 19800000).toISOString().slice(0, 10)

export { money, pct, grade, indian }
