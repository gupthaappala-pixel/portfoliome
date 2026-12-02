import { lazy, Suspense } from "react";
import { useLocation } from "react-router-dom";
import AppRoutes from "./routes";
import Layout from "./components/layout/Layout/Layout";

// "/"        → The Lohith Voyage: 3D space flight past six planets (home page)
// Every other route (incl. /classic) keeps the original layout.
const SpaceHome = lazy(() => import("./space/SpaceHome"));

const IMMERSIVE = { "/": SpaceHome };

function App() {
  const { pathname } = useLocation();
  const Immersive = IMMERSIVE[pathname.replace(/\/+$/, "") || "/"];

  if (Immersive) {
    return (
      <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#04050D" }} />}>
        <Immersive />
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
