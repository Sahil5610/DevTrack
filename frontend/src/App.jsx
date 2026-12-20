import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import MainLayout from "./layouts/MainLayout";

import Dashboard from "./pages/Dashboard";
import Issues from "./pages/Issues";
import KanbanBoard from "./pages/KanbanBoard";
import Discussions from "./pages/Discussions";

import Login from "./pages/Login";
import Register from "./pages/Register";

import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* Public routes */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Protected routes */}
                <Route element={<ProtectedRoute />}>

                    <Route element={<MainLayout />}>

                        <Route
                            index
                            element={<Dashboard />}
                        />

                        <Route
                            path="/issues"
                            element={<Issues />}
                        />

                        <Route
                            path="/board"
                            element={<KanbanBoard />}
                        />

                        <Route
                            path="/discussions"
                            element={<Discussions />}
                        />

                    </Route>

                </Route>

                {/* Unknown routes */}
                <Route
                    path="*"
                    element={<Navigate to="/" replace />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;