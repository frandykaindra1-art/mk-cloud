import { useState } from "react";
import ServerForm from "../components/ServerForm";
import ServerTable from "../components/ServerTable";
// import DashboardCard dst. tetap pakai punya lu yang lama

function Dashboard() {
  const [editingTask, setEditingTask] = useState(null);
  const [refreshKey, setRefreshKey] = useState(0);

  const refresh = () => setRefreshKey((k) => k + 1);

  const handleSuccess = () => {
    setEditingTask(null);
    refresh();
  };

  return (
    <div>
      <h2 className="mb-4">Dashboard</h2>

      {/* Bagian 4 DashboardCard dari kode lama lu taruh di sini */}

      <ServerForm
        editingTask={editingTask}
        onSuccess={handleSuccess}
        onCancel={() => setEditingTask(null)}
      />
      <ServerTable
        refreshKey={refreshKey}
        onEdit={setEditingTask}
        onChanged={refresh}
      />
    </div>
  );
}

export default Dashboard;
