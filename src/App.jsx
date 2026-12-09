import { Routes, Route } from "react-router";
import Layout from "./components/Layout";
import StartPage from "./pages/StartPage";
import PresentationsPage from "./pages/PresentationsPage";
import PresentationDetailPage from "./pages/PresentationDetailPage";
import NotFoundPage from "./pages/NotFoundPage";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<StartPage />} />
        <Route path="/presentations" element={<PresentationsPage />} />
        <Route path="/presentations/:id" element={<PresentationDetailPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}


export default App;
