import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import ErrorBoundary from './components/ErrorBoundary';

// Layouts
import MainLayout from './layouts/MainLayout';
import DashboardLayout from './layouts/DashboardLayout';

// Pages
import Home from './pages/Home';
import About from './pages/About';
import Departments from './pages/Departments';
import Services from './pages/Services';
import Contact from './pages/Contact';
import Login from './pages/Login';
import Register from './pages/Register';
import DoctorsList from './pages/DoctorsList';
import DoctorDetails from './pages/DoctorDetails';
import BookAppointment from './pages/BookAppointment';
import PatientDashboard from './pages/PatientDashboard';
import PatientAppointments from './pages/PatientAppointments';
import MedicalRecords from './pages/MedicalRecords';
import Prescriptions from './pages/Prescriptions';
import Profile from './pages/Profile';
import Notifications from './pages/Notifications';
import DoctorDashboard from './pages/DoctorDashboard';
import AdminDashboard from './pages/AdminDashboard';

function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <Router>
          <Routes>
            {/* Public Routes */}
            <Route element={<MainLayout />}>
              <Route path="/" element={<Home />} />
              <Route path="/about" element={<About />} />
              <Route path="/departments" element={<Departments />} />
              <Route path="/services" element={<Services />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/doctors" element={<DoctorsList />} />
              <Route path="/doctors/:id" element={<DoctorDetails />} />

              {/* Protected Booking Route */}
              <Route path="/book/:id" element={
                <ProtectedRoute roles={['patient']}><BookAppointment /></ProtectedRoute>
              } />
            </Route>

            {/* Dashboard Routes */}
            <Route element={<DashboardLayout />}>
              {/* Patient */}
              <Route path="/patient/dashboard" element={
                <ProtectedRoute roles={['patient']}><PatientDashboard /></ProtectedRoute>
              } />
              <Route path="/patient/appointments" element={
                <ProtectedRoute roles={['patient']}><PatientAppointments /></ProtectedRoute>
              } />
              <Route path="/patient/records" element={
                <ProtectedRoute roles={['patient']}><MedicalRecords /></ProtectedRoute>
              } />
              <Route path="/patient/prescriptions" element={
                <ProtectedRoute roles={['patient']}><Prescriptions /></ProtectedRoute>
              } />
              <Route path="/profile" element={
                <ProtectedRoute roles={['patient', 'doctor', 'admin']}><Profile /></ProtectedRoute>
              } />
              <Route path="/notifications" element={
                <ProtectedRoute roles={['patient', 'doctor', 'admin']}><Notifications /></ProtectedRoute>
              } />

              {/* Doctor */}
              <Route path="/doctor/dashboard" element={
                <ProtectedRoute roles={['doctor']}><DoctorDashboard /></ProtectedRoute>
              } />

              {/* Admin */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>
              } />
            </Route>
          </Routes>
        </Router>
      </AuthProvider>
    </ErrorBoundary>
  );
}

export default App;
