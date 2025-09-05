import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import ProblemDetail from "./pages/ProblemDetail";
import { ROUTES } from "./configs/routes";

function App() {
    return (
        <Router>
            <Routes>
                <Route path={ROUTES.HOME} element={<Home />} />
                <Route path={ROUTES.PROBLEMS} element={<Home />} />
                <Route path={ROUTES.PROBLEM_DETAIL} element={<ProblemDetail />} />
            </Routes>
        </Router>
    );
}

export default App;
