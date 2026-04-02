import { useApp } from "../context/AppContext";

export default function RoleToggle() {
  const { role, setRole } = useApp();

  return (
    <select
      value={role}
      onChange={(e) => setRole(e.target.value)}
      className="bg-gray-800 text-white px-3 py-2 rounded-lg border border-gray-600"
    >
      <option value="viewer">Viewer</option>
      <option value="admin">Admin</option>
    </select>
  );
}