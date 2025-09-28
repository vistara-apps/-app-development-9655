const AppShell = ({ children }) => {
  return (
    <div className="min-h-screen bg-bg">
      <div className="container mx-auto max-w-6xl">
        {children}
      </div>
    </div>
  )
}

export default AppShell