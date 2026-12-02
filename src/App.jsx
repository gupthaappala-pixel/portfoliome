import { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes";
import Layout from "./components/layout/Layout/Layout";

// Immersive 3D "Lohith Line" metro experience lives at "/".
// Every other route (incl. /classic) keeps the original layout.
const TransitHome = lazy(() => import("./transit/TransitHome"));

function App() {
  const { pathname } = useLocation();

  if (pathname === "/") {
    return (
      <Suspense fallback={<div className="lx-boot" />}>
        <TransitHome />
      </Suspense>
    );
  }

  return (
    <Layout>
      <AppRoutes />
    </Layout>
  );
}

export default App;
