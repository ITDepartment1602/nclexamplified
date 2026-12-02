
import { lazy, Suspense } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Preloader from "./components/common/Preloader";
import ScrollToHash from "./components/common/ScrollToHash";
import { ReadySignal } from "./lib/preloader";
// The landing page is loaded with the app itself, not lazily: lazy, it was a
// second round trip (app → landing code → animation library) before anything
// could show, and each extra trip hurts most on a slow or flaky connection.
import Index from "./pages/Index";

// No global toaster/tooltip providers: nothing on the site shows a toast or a
// tooltip, and they pulled ~200 KB of Radix code into the first load. A page
// that needs toasts should render <Toaster /> itself.

const About    = lazy(() => import("./pages/About"));
const Services = lazy(() => import("./pages/Services"));
const Contact  = lazy(() => import("./pages/Contact"));
const NotFound = lazy(() => import("./pages/NotFound"));

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Preloader />
      <ScrollToHash />
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <ReadySignal name="route" />
      </Suspense>
    </BrowserRouter>
  </QueryClientProvider>
);

export default App;
