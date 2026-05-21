import { ReactNode, useState } from 'react'
import Header from './Header'
import Footer from './Footer'
import DisclaimerBar from './DisclaimerBar'
import MysticBg from '../MysticBg/MysticBg'

export default function Layout({ children }: { children: ReactNode }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen flex flex-col relative">
      <MysticBg />
      <Header mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
      <main className="flex-1 relative z-10">
        {children}
      </main>
      <DisclaimerBar />
      <Footer />
    </div>
  )
}
