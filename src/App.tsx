import { useEffect } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "@/pages/auth/LoginPage";
import AppLayout from "@/components/layout/AppLayout";

function DashboardHome() {
  return (
    <div>
      <h1 className="text-2xl font-bold">Welcome to TNTP Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Payment Reconciliation &amp; Identity Access Gateway
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="font-semibold">Reconciliation</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Manage payment reconciliation tasks
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="font-semibold">Identity Access</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Control user access and permissions
          </p>
        </div>
        <div className="rounded-lg border bg-card p-6 shadow-sm">
          <h3 className="font-semibold">Reports</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            View reconciliation reports and analytics
          </p>
        </div>
      </div>
    </div>
  );
}

function PlaceholderPage({ title }: { title: string }) {
  return (
    <div>
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted-foreground">This section is under development.</p>
    </div>
  );
}

function App() {
  useEffect(() => {
    // Set document title dynamically (index.html is protected)
    document.title = "TNTP - The New Tomorrow's Project";

    // Update meta description
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta) {
      descMeta.setAttribute(
        "content",
        "TNTP - The New Tomorrow's Project | Payment Reconciliation & Identity Access Gateway"
      );
    }

    // Update meta author
    const authorMeta = document.querySelector('meta[name="author"]');
    if (authorMeta) {
      authorMeta.setAttribute("content", "TNTP");
    }

    // Add canonical link for tntp.com.ng
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://tntp.com.ng");
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/dashboard" element={<AppLayout />}>
          <Route index element={<DashboardHome />} />
          <Route path="reconciliation" element={<PlaceholderPage title="Reconciliation" />} />
          <Route path="users" element={<PlaceholderPage title="Users" />} />
          <Route path="settings" element={<PlaceholderPage title="Settings" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
