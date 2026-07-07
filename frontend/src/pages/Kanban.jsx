import DashboardLayout from "../layouts/DashboardLayout";
import KanbanBoard from "../components/kanban/KanbanBoard";

function Kanban() {
  return (
    <DashboardLayout>
      <KanbanBoard />
    </DashboardLayout>
  );
}

export default Kanban;