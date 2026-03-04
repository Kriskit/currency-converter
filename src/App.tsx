import { useState, useEffect, useCallback } from 'react'
import CurrencySelect from './components/CurrencySelect'
import AmountInput from './components/AmountInput'
import ResultDisplay from './components/ResultDisplay'
import SwapButton from './components/SwapButton'
import './App.css'

interface Currencies {
  [code: string]: string
}

interface RateResponse {
  amount: number
  base: string
  date: string
  rates: { [code: string]: number }
}

function App() {
  const [currencies, setCurrencies] = useState<Currencies>({})
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('EUR')
  const [amount, setAmount] = useState('1')
  const [result, setResult] = useState<RateResponse | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    fetch('https://api.frankfurter.dev/v1/currencies')
      .then(res => res.json())
      .then(data => setCurrencies(data))
      .catch(() => setError('Failed to load currencies'))
  }, [])

  const convert = useCallback(async () => {
    const num = parseFloat(amount)
    if (!num || num <= 0 || from === to) {
      if (from === to) {
        setResult({ amount: num || 0, base: from, date: new Date().toISOString().slice(0, 10), rates: { [to]: num || 0 } })
      }
      return
    }

    setLoading(true)
    setError('')
    try {
      const res = await fetch(
        `https://api.frankfurter.dev/v1/latest?amount=${num}&from=${from}&to=${to}`
      )
      if (!res.ok) throw new Error('Conversion failed')
      const data: RateResponse = await res.json()
      setResult(data)
    } catch {
      setError('Failed to fetch rate. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [amount, from, to])

  useEffect(() => {
    const timer = setTimeout(convert, 400)
    return () => clearTimeout(timer)
  }, [convert])

  const handleSwap = () => {
    setFrom(to)
    setTo(from)
  }

  const convertedAmount = result?.rates?.[to]

  return (
    <div className="app">
      <header className="header">
        <div className="logo">💱</div>
        <h1>Currency Converter</h1>
        <p className="subtitle">Real-time exchange rates from ECB</p>
      </header>

      <div className="card">
        <div className="field-group">
          <label className="label">Amount</label>
          <AmountInput value={amount} onChange={setAmount} />
        </div>

        <div className="currency-row">
          <div className="field-group flex-1">
            <label className="label">From</label>
            <CurrencySelect
              currencies={currencies}
              value={from}
              onChange={setFrom}
            />
          </div>

          <SwapButton onClick={handleSwap} />

          <div className="field-group flex-1">
            <label className="label">To</label>
            <CurrencySelect
              currencies={currencies}
              value={to}
              onChange={setTo}
            />
          </div>
        </div>

        <ResultDisplay
          loading={loading}
          error={error}
          amount={amount}
          from={from}
          to={to}
          convertedAmount={convertedAmount}
          date={result?.date}
        />
      </div>

      <footer className="footer">
        Powered by <a href="https://frankfurter.dev" target="_blank" rel="noopener">Frankfurter API</a> · ECB data
      </footer>
    </div>
  )
}

export default App
