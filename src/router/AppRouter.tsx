import { Routes, Route } from "react-router-dom";
import AuthLayout from "../layouts/AuthLayout";
import SignIn from "../auth/SignIn";
import SignUp from "../auth/SignUp";
import AfterAuth from "../auth/AfterAuth";
import PostLoginRedirect from "../auth/PostLoginRedirect";
import Unauthorized from "../auth/Unauthorized";
import { ProtectedRoute } from "../auth/ProtectedRoute";
import RoleGuard from "../auth/RoleGuard";
import DashboardLayout from "../layouts/DashboardLayout";
import Index from "../pages/Index";
import Customers from "../pages/Customers";
import Vehicles from "../pages/Vehicles";
import Services from "../pages/Services";


function App() {
  return (
      <Routes>

        <Route path="/" element={<SignIn />} />
        <Route path="/login" element={<SignIn />} />

        <Route element={ <AuthLayout /> }>
            <Route path='sign-in' element={ <SignIn /> } />
            <Route path='sign-up' element={ <SignUp /> } />
            <Route path='after-auth' element={
              <>
                <AfterAuth />
                <PostLoginRedirect />
              </>
            } />
            <Route path='unauthorized' element={ <Unauthorized /> } />
        </Route>

        <Route element={ <ProtectedRoute /> }>
          <Route path='dashboard/index' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'STAFF', 'MECHANIC']}>
              <DashboardLayout>
                <Index />
              </DashboardLayout>
            </RoleGuard>
            } />
        </Route>

        <Route element={ <ProtectedRoute /> }>
          <Route path='dashboard/customers' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'STAFF']}>
              <DashboardLayout>
                <Customers />
              </DashboardLayout>
            </RoleGuard>
            } />
        </Route>

        <Route element={ <ProtectedRoute /> }>
          <Route path='dashboard/vehicles' element={ 
            <RoleGuard allowedRoles={['ADMIN', 'STAFF', 'MECHANIC']}>
              <DashboardLayout>
                <Vehicles />
              </DashboardLayout>
            </RoleGuard>
            } />
        </Route>

        <Route element={ <ProtectedRoute /> }>
          <Route path='dashboard/services' element={ 
            <RoleGuard allowedRoles={['ADMIN']}>
              <DashboardLayout>
                <Services />
              </DashboardLayout>
            </RoleGuard>
            } />
        </Route>

      </Routes>
  );
}

export default App;