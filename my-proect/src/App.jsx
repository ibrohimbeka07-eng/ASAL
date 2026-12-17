import { Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layput from "./layout/Layput.jsx";
import Home from "./pages/Home.jsx";
import Collection from "./pages/Collection.jsx";
import Story from "./pages/Story.jsx";

export default function App() {
  return (
    <Suspense fallback={<p className="p-10">...</p>}>
      <BrowserRouter>
        <Routes>
          <Route element={<Layput />}>
            <Route path="/" element={<Home />} />
            <Route path="/collection" element={<Collection />} />
            <Route path="/story" element={<Story />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </Suspense>
  );
}