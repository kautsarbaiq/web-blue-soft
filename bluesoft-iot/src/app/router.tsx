import { lazy, Suspense, type ReactElement } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { Loader } from '@/components/common/Loader'
import { RootLayout } from './RootLayout'

const HomePage = lazy(() => import('@/features/home/pages/HomePage'))
const AboutPage = lazy(() => import('@/features/about/pages/AboutPage'))
const CareerPage = lazy(() => import('@/features/career/pages/CareerPage'))
const CaseStudiesPage = lazy(() => import('@/features/case-studies/pages/CaseStudiesPage'))
const ClientStoriesPage = lazy(() => import('@/features/client-stories/pages/ClientStoriesPage'))
const ContactPage = lazy(() => import('@/features/contact/pages/ContactPage'))
const HowWeWorkPage = lazy(() => import('@/features/how-we-work/pages/HowWeWorkPage'))
const IndustryPage = lazy(() => import('@/features/industries/pages/IndustryPage'))
const ServicePage = lazy(() => import('@/features/services/pages/ServicePage'))
const PenetrationTestingPage = lazy(() => import('@/features/services/pages/PenetrationTestingPage'))
const DashboardPage = lazy(() => import('@/features/dashboard/pages/DashboardPage'))
const LoginPage = lazy(() => import('@/features/auth/pages/LoginPage'))
const UsersPage = lazy(() => import('@/features/users/pages/UsersPage'))
const DocumentationPage = lazy(() => import('@/features/documentation/pages/DocumentationPage'))
const HelpCenterPage = lazy(() => import('@/features/help-center/pages/HelpCenterPage'))
const TechnologyStackPage = lazy(() => import('@/features/technology-stack/pages/TechnologyStackPage'))
const FaqsPage = lazy(() => import('@/features/faqs/pages/FaqsPage'))
const PartnerProgramPage = lazy(() => import('@/features/partner-program/pages/PartnerProgramPage'))
const SupportPage = lazy(() => import('@/features/support/pages/SupportPage'))

function withSuspense(element: ReactElement) {
  return <Suspense fallback={<Loader />}>{element}</Suspense>
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: withSuspense(<HomePage />) },
      { path: 'about', element: withSuspense(<AboutPage />) },
      { path: 'career', element: withSuspense(<CareerPage />) },
      { path: 'case-studies', element: withSuspense(<CaseStudiesPage />) },
      { path: 'client-stories', element: withSuspense(<ClientStoriesPage />) },
      { path: 'contact', element: withSuspense(<ContactPage />) },
      { path: 'how-we-work', element: withSuspense(<HowWeWorkPage />) },
      { path: 'industries/:slug', element: withSuspense(<IndustryPage />) },
      { path: 'services/penetration-testing', element: withSuspense(<PenetrationTestingPage />) },
      { path: 'services/:slug', element: withSuspense(<ServicePage />) },
      { path: 'dashboard', element: withSuspense(<DashboardPage />) },
      { path: 'login', element: withSuspense(<LoginPage />) },
      { path: 'users', element: withSuspense(<UsersPage />) },
      { path: 'documentation', element: withSuspense(<DocumentationPage />) },
      { path: 'help-center', element: withSuspense(<HelpCenterPage />) },
      { path: 'technology-stack', element: withSuspense(<TechnologyStackPage />) },
      { path: 'faqs', element: withSuspense(<FaqsPage />) },
      { path: 'partner-program', element: withSuspense(<PartnerProgramPage />) },
      { path: 'support', element: withSuspense(<SupportPage />) },
    ],
  },
])

export function AppRouter() {
  return <RouterProvider router={router} />
}
