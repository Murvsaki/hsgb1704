import { Routes, Route } from "react-router-dom";

import { HomePage } from "../../pages/home";
import { FormPage } from "../../pages/form";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/form" element={<FormPage />} />
    </Routes>
  );
}
