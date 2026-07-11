import { DemoPage } from "./components/landing/DemoPage";
import { LandingPage } from "./components/landing/LandingPage";

export function App() {
  return window.location.pathname.startsWith("/demo") ? <DemoPage /> : <LandingPage />;
}

