import { useCallback, useEffect, useMemo, useState } from "react";
import { Calendar as CalendarIcon, Settings as SettingsIcon } from "lucide-react";
import Sidebar from "./components/Sidebar";
import PageHeader from "./components/PageHeader";
import Toolbar from "./components/Toolbar";
import TaskTable from "./components/TaskTable";
import TaskModal from "./components/TaskModal";
import NotificationToast from "./components/NotificationToast";
import ComingSoon from "./components/ComingSoon";
import useMediaQuery from "./hooks/useMediaQuery";
import { initialTasks, categories } from "./data/tasks";
import { colors } from "./theme";
import { computeDueMeta, formatDMY, formatHM } from "./utils/dates";

const CURRENT_USER = "Abdurahmon";
const statusToNav = { all: "all", active: "active", inactive: "done" };

export default function App() {
  const [tasks, setTasks] = useState(initialTasks);
  const [page, setPage] = useState("tasks"); // tasks | calendar | settings
  const [statusTab, setStatusTab] = useState("all"); // all | active | inactive
  const [mineOnly, setMineOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState(null);
  const [search, setSearch] = useState("");

  const [modalOpen, setModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  const [notifOn, setNotifOn] = useState(true);
  const [soundOn, setSoundOn] = useState(true);
  const [toastDismissed, setToastDismissed] = useState(false);

  const isMobile = useMediaQuery("(max-width: 768px)");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const closeModal = useCallback(() => setModalOpen(false), []);

  useEffect(() => {
    if (!isMobile || !sidebarOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") setSidebarOpen(false);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isMobile, sidebarOpen]);

  const currentNavKey = mineOnly ? "mine" : page === "tasks" ? statusToNav[statusTab] : page;

  const categoryCounts = useMemo(() => {
    const counts = {};
    for (const cat of categories) counts[cat] = 0;
    for (const t of tasks) counts[t.category] = (counts[t.category] || 0) + 1;
    return counts;
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    let list = tasks;
    if (mineOnly) list = list.filter((t) => t.assignedTo === CURRENT_USER);
    if (statusTab === "active") list = list.filter((t) => t.active);
    if (statusTab === "inactive") list = list.filter((t) => !t.active);
    if (activeCategory) list = list.filter((t) => t.category === activeCategory);
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      list = list.filter((t) => t.name.toLowerCase().includes(q));
    }
    return list;
  }, [tasks, mineOnly, statusTab, activeCategory, search]);

  const urgentTask = useMemo(() => {
    const candidates = tasks.filter((t) => t.active && t.daysColor === "red");
    return candidates[0] || null;
  }, [tasks]);

  function handleViewChange(key) {
    if (key === "all") {
      setPage("tasks");
      setStatusTab("all");
      setMineOnly(false);
    } else if (key === "active") {
      setPage("tasks");
      setStatusTab("active");
      setMineOnly(false);
    } else if (key === "done") {
      setPage("tasks");
      setStatusTab("inactive");
      setMineOnly(false);
    } else if (key === "mine") {
      setPage("tasks");
      setStatusTab("all");
      setMineOnly(true);
    } else {
      setPage(key); // calendar | settings
    }
  }

  function handleStatusTab(tab) {
    setPage("tasks");
    setStatusTab(tab);
    setMineOnly(false);
  }

  function handleCategoryClick(cat) {
    setPage("tasks");
    setActiveCategory((prev) => (prev === cat ? null : cat));
  }

  function toggleActive(id) {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, active: !t.active } : t)));
  }

  function deleteTask(id) {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  }

  function openAddModal() {
    setEditingTask(null);
    setModalOpen(true);
  }

  function openEditModal(task) {
    setEditingTask(task);
    setModalOpen(true);
  }

  function saveTask(form) {
    const meta = computeDueMeta(form.dueDate);

    if (editingTask) {
      setTasks((prev) =>
        prev.map((t) =>
          t.id === editingTask.id
            ? {
                ...t,
                name: form.name,
                category: form.category,
                assignedTo: form.assignedTo,
                dueISO: form.dueDate,
                dueDate: meta.dueDate,
                daysLabel: meta.daysLabel,
                daysColor: meta.daysColor,
              }
            : t
        )
      );
    } else {
      const now = new Date();
      const newTask = {
        id: Date.now(),
        name: form.name,
        category: form.category,
        createdBy: CURRENT_USER,
        createdRelative: `Bugun ${formatHM(now)}`,
        createdAbsolute: formatDMY(now),
        createdTime: formatHM(now),
        assignedTo: form.assignedTo,
        dueISO: form.dueDate,
        dueDate: meta.dueDate,
        daysLabel: meta.daysLabel,
        daysColor: meta.daysColor,
        active: true,
      };
      setTasks((prev) => [newTask, ...prev]);
    }
    setModalOpen(false);
    setEditingTask(null);
  }

  return (
    <div style={{ display: "flex", background: colors.bg, minHeight: "100vh", fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}>
      <Sidebar
        view={currentNavKey}
        onViewChange={handleViewChange}
        categoryCounts={categoryCounts}
        activeCategory={activeCategory}
        onCategoryClick={handleCategoryClick}
        notifOn={notifOn}
        onNotifToggle={() => setNotifOn((v) => !v)}
        isMobile={isMobile}
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {isMobile && sidebarOpen && (
        <button
          onClick={() => setSidebarOpen(false)}
          aria-label="Menyuni yopish"
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.55)",
            zIndex: 55,
            border: "none",
            cursor: "pointer",
            padding: 0,
          }}
        />
      )}

      <main style={{ flex: 1, minWidth: 0 }}>
        <PageHeader
          soundOn={soundOn}
          onSoundToggle={() => setSoundOn((v) => !v)}
          isMobile={isMobile}
          onMenuClick={() => setSidebarOpen((v) => !v)}
        />

        {page === "tasks" && (
          <>
            <Toolbar
              statusTab={statusTab}
              onStatusTab={handleStatusTab}
              search={search}
              onSearch={setSearch}
              onAddClick={openAddModal}
              isMobile={isMobile}
            />
            <TaskTable
              tasks={filteredTasks}
              onToggleActive={toggleActive}
              onEdit={openEditModal}
              onDelete={deleteTask}
              isMobile={isMobile}
            />
          </>
        )}

        {page === "calendar" && (
          <ComingSoon icon={CalendarIcon} title="Kalendar" subtitle="Bu bo'lim tez orada qo'shiladi." isMobile={isMobile} />
        )}

        {page === "settings" && (
          <ComingSoon icon={SettingsIcon} title="Sozlamalar" subtitle="Bu bo'lim tez orada qo'shiladi." isMobile={isMobile} />
        )}
      </main>

      {modalOpen && (
        <TaskModal initialTask={editingTask} onClose={closeModal} onSave={saveTask} isMobile={isMobile} />
      )}

      {notifOn && !toastDismissed && urgentTask && (
        <NotificationToast
          task={urgentTask}
          onDismiss={() => setToastDismissed(true)}
          onPlaySound={() => {}}
          isMobile={isMobile}
        />
      )}
    </div>
  );
}
