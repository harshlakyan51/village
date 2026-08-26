import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";
import Households from "./pages/Households/Household";
import Members from "./pages/Members/Member";
import Complaints from "./pages/Complaints/Complaints";
import Wards from "./pages/Wards/Ward";
import Analytics from "./pages/Analytics/Analytics";
import MyHousehold from "./pages/MyHousehold/MyHousehold";
import MyFamily from "./pages/MyFamily/MyFamily";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleRoute from "./components/Common/RoleRoute/RoleRoute";
import Profile from "./pages/Profile/Profile";
import DashboardLayout from "./components/layout/DashboardLayout/DashboardLayout";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ================= PUBLIC ================= */}

        <Route path="/" element={<Login />} />

        {/* ================= SHARED ================= */}

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <DashboardLayout>
                <Dashboard />
              </DashboardLayout>
            </ProtectedRoute>
          }
        />

        <Route
          path="/analytics"
          element={
            <ProtectedRoute>
              <Analytics />
            </ProtectedRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <RoleRoute allowedRoles={["ADMIN", "MEMBER"]}>
              <Profile />
            </RoleRoute>
          }
        />
        {/* ================= ADMIN ONLY ================= */}

        <Route
          path="/households"
          element={
            <RoleRoute allowedRoles={["ADMIN"]}>
              <Households />
            </RoleRoute>
          }
        />

        <Route
          path="/members"
          element={
            <RoleRoute allowedRoles={["ADMIN"]}>
              <Members />
            </RoleRoute>
          }
        />

        <Route
          path="/wards"
          element={
            <RoleRoute allowedRoles={["ADMIN"]}>
              <Wards />
            </RoleRoute>
          }
        />

        {/* ================= ADMIN + MEMBER ================= */}

        <Route
          path="/complaints"
          element={
            <RoleRoute allowedRoles={["ADMIN", "MEMBER"]}>
              <Complaints />
            </RoleRoute>
          }
        />

        <Route
          path="/my-household"
          element={
            <RoleRoute allowedRoles={["MEMBER"]}>
              <MyHousehold />
            </RoleRoute>
          }
        />

        <Route
          path="/my-family"
          element={
            <RoleRoute allowedRoles={["MEMBER"]}>
              <MyFamily />
            </RoleRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
