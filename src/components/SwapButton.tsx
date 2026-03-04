interface Props {
  onClick: () => void
}

export default function SwapButton({ onClick }: Props) {
  return (
    <button className="swap-btn" onClick={onClick} title="Swap currencies" aria-label="Swap currencies">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M7 16V4m0 0L3 8m4-4l4 4M17 8v12m0 0l4-4m-4 4l-4-4" />
      </svg>
    </button>
  )
}
