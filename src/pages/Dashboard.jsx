import DashboardLayouts from "../layouts/DashboardLayouts";
import { motion as Motion } from "framer-motion";
import useAuth from "../hooks/useAuth";

export default function Dashboard() {
  const { user } = useAuth();

  return (
    <DashboardLayouts>
      <Motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.35 }}>
        <h1 className="text-3xl font-bold mb-4">Welcome{user ? `, ${user.username}` : ""}!</h1>
        <p className="text-gray-600">This is your dashboard. Add widgets, charts, or whatever you need here.</p>

        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg shadow">Widget 1</div>
          <div className="p-4 bg-white rounded-lg shadow">Widget 2</div>
        </div>
      </Motion.div>
    </DashboardLayouts>
  );
}
