interface Props {
  loading: boolean
  error: string
  amount: string
  from: string
  to: string
  convertedAmount?: number
  date?: string
}

export default function ResultDisplay({ loading, error, amount, from, to, convertedAmount, date }: Props) {
  if (error) {
    return <div className="result"><span className="result-error">{error}</span></div>
  }

  if (loading) {
    return <div className="result"><span className="result-loading">Converting…</span></div>
  }

  if (convertedAmount === undefined) {
    return <div className="result"><span className="result-loading">Enter an amount to convert</span></div>
  }

  const formatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 4,
  }).format(convertedAmount)

  const num = parseFloat(amount) || 0
  const rate = num > 0 ? convertedAmount / num : 0
  const rateFormatted = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 4,
    maximumFractionDigits: 6,
  }).format(rate)

  return (
    <div className="result">
      <div className="result-value">
        {formatted} {to}
      </div>
      <div className="result-detail">
        1 {from} = {rateFormatted} {to}
        {date && ` · ${date}`}
      </div>
    </div>
  )
}
