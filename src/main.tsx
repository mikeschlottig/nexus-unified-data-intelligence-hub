import '@/lib/errorReporter';
import { enableMapSet } from "immer";
enableMapSet();
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ErrorBoundary } from '@/components/ErrorBoundary';
import { RouteErrorBoundary } from '@/components/RouteErrorBoundary';
import '@/index.css'
import { HomePage } from '@/pages/HomePage'
import { DataExplorerPage } from '@/pages/DataExplorerPage'
import { IngestionPage } from '@/pages/IngestionPage'
import { AIAssistantPage } from '@/pages/AIAssistantPage'
import { ReportsPage } from '@/pages/ReportsPage'
import { ManagementPage } from '@/pages/ManagementPage'
import { AppLayout } from '@/components/layout/AppLayout'
const queryClient = new QueryClient();
const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout container><HomePage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/explorer",
    element: <AppLayout container><DataExplorerPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/ingestion",
    element: <AppLayout container><IngestionPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/ai",
    element: <AppLayout container><AIAssistantPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/reports",
    element: <AppLayout container><ReportsPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
  {
    path: "/management",
    element: <AppLayout container><ManagementPage /></AppLayout>,
    errorElement: <RouteErrorBoundary />,
  },
]);
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ErrorBoundary>
        <RouterProvider router={router} />
      </ErrorBoundary>
    </QueryClientProvider>
  </StrictMode>,
)