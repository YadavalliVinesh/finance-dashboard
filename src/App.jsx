import RoleToggle from "./components/RoleToggle";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black text-white p-6">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-4xl font-bold tracking-wide">
          💰 Finance Dashboard
        </h1>
        <RoleToggle />
      </div>

      {/* Dashboard */}
      <Dashboard />
    </div>
  );
}