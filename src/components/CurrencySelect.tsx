interface Props {
  currencies: { [code: string]: string }
  value: string
  onChange: (val: string) => void
}

export default function CurrencySelect({ currencies, value, onChange }: Props) {
  const sorted = Object.entries(currencies).sort((a, b) => a[0].localeCompare(b[0]))

  return (
    <select
      className="select"
      value={value}
      onChange={e => onChange(e.target.value)}
    >
      {sorted.length === 0 && <option>Loading...</option>}
      {sorted.map(([code, name]) => (
        <option key={code} value={code}>
          {code} — {name}
        </option>
      ))}
    </select>
  )
}
