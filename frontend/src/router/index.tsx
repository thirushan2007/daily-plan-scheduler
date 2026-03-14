import { BrowserRouter, Route, Routes } from "react-router";
import Home from "../pages/home/home";
import Login from "../pages/login/login";

const MainRouter = () => {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/login" element={<Login />} />
        <Route path="/home" element={<Home />} />
      </Routes>
    </div>
  );
};

export default MainRouter;
