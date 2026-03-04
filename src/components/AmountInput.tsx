interface Props {
  value: string
  onChange: (val: string) => void
}

export default function AmountInput({ value, onChange }: Props) {
  return (
    <input
      type="number"
      className="input input-large"
      value={value}
      onChange={e => onChange(e.target.value)}
      min="0"
      step="any"
      placeholder="0.00"
    />
  )
}
