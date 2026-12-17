import { Navigate, Route, Routes, useNavigate } from "react-router-dom";
import Login from "./components/Login.jsx";
import Home from "./screen/Home.jsx";
import NotFound from "./screen/NotFound.jsx";
import { useContext, useEffect } from "react";
import DataContext from "./context/DataContext.js";
import Feedback from "./screen/Feedback.jsx";
import Thanks from "./screen/Thanks.jsx";
import StayWatcher from "./components/StayWatcher/StayWatcher.jsx";
function App() {
  const navigate = useNavigate();

  const { auth } = useContext(DataContext);
  const userNoLongerExists = localStorage.getItem("hasDoneFeedback");

  useEffect(() => {
    if (userNoLongerExists === "true") {
      navigate("/thanks");
    }
  }, [navigate, userNoLongerExists]);

  return (
    <>
      <div className="desktop:hidden isolate mx-auto w-full md:max-w-2xl md:shadow-xl min-h-screen bg-white">
        {!userNoLongerExists || userNoLongerExists === "false" ? (
          <>
            <StayWatcher />
            <Routes>
              
              <Route path="/" element={<Navigate to="/login" replace />} />
              <Route path="*" element={<Navigate to="/login" replace />} />
              <Route path="/login" element={<Login auth={auth} />} />
              <Route path="/home" element={<Home auth={auth} />} />
              <Route path="/not-found" element={<NotFound />} />
              <Route path="/feedback" element={<Feedback />} />
            </Routes>
          </>
        ) : (
          <Routes>
            <Route path="/" element={<Navigate to="/thanks" replace />} />
            <Route path="*" element={<Navigate to="/thanks" replace />} />
            <Route path="/thanks" element={<Thanks />} />
          </Routes>
        )}
      </div>
      <div className="hidden desktop:flex h-screen flex-col items-center justify-center gap-3 w-full px-6 text-center bg-tertiary">
        <img src="/logo.png" alt="Eazotel" className="w-16 h-16 object-contain" />
        <h1 className="text-xl font-semibold text-primary">Open this page on your phone or tablet</h1>
        <p className="text-secondary max-w-md">
          Scan the QR code in your room with your phone to ask the hotel for anything during your stay.
        </p>
      </div>
    </>
  );
}

export default App;
