export default function Layout({ children }) {
  return (
    <div className="relative min-h-screen" style={{ background: '#0a0a0a' }}>
      <main className="relative z-10">
        {children}
      </main>
    </div>
  )
}
