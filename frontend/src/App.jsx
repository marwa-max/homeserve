import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { LangProvider } from "./contexts/LangContext";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Services from "./pages/Services";
import CreateRequest from "./pages/CreateRequest";
import Providers from "./pages/Providers";
import ProviderDashboard from "./pages/ProviderDashboard";
import MyRequests from "./pages/MyRequests";
import RequestDetails from "./pages/RequestDetails";
import ServiceDetails from "./pages/ServiceDetails";
import Messages from "./pages/Messages";
import AdminDashboard from "./pages/AdminDashboard";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <LangProvider>
        <BrowserRouter basename="/homeserve">
          <div className="min-h-screen flex flex-col">
            <Navbar />
            <main className="flex-grow">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:id" element={<ServiceDetails />} />
                <Route path="/create-request" element={<CreateRequest />} />
                <Route path="/providers" element={<Providers />} />
                <Route path="/provider-dashboard" element={<ProviderDashboard />} />
                <Route path="/my-requests" element={<MyRequests />} />
                <Route path="/request/:id" element={<RequestDetails />} />
                <Route path="/messages" element={<Messages />} />
                <Route path="/admin" element={<AdminDashboard />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </BrowserRouter>
      </LangProvider>
    </AuthProvider>
  );
}

export default App;