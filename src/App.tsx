import { Toaster } from "@/components/ui/toaster";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import LoadingScreen from "@/components/LoadingScreen";
import SplashCursor from "@/components/SplashCursor";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const App = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    try {
      if (sessionStorage.getItem('portfolio-visited')) setIsLoading(false);
      else sessionStorage.setItem('portfolio-visited', 'true');
    } catch {
      // The first-visit animation still completes when storage is unavailable.
    }
  }, []);

  const finishLoading = useCallback(() => setIsLoading(false), []);

  return (
    <>
      <SplashCursor />
      {isLoading && <LoadingScreen onLoadingComplete={finishLoading} />}
      {!isLoading && (
        <>
          <Toaster />
          <BrowserRouter basename={import.meta.env.BASE_URL}>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </>
      )}
    </>
  );
};

export default App;
