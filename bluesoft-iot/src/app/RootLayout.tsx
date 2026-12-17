import { Outlet, ScrollRestoration } from 'react-router-dom'
import { BackToTop } from '@/components/common/BackToTop'
import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { WhatsAppButton } from '@/components/layout/WhatsAppButton'

export function RootLayout() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      <BackToTop />
      <WhatsAppButton />
      <ScrollRestoration />
    </>
  )
}
