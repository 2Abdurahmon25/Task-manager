// Seed data. daysLabel/daysColor are fixed here (mock history from 2025),
// while tasks added through the UI compute their own days-remaining live.
export const initialTasks = [
  {
    id: 1,
    name: "Praktika",
    category: "Dars",
    createdBy: "Abdurahmon",
    createdRelative: "Bugun 10:30",
    createdAbsolute: "31.07.2025",
    createdTime: "10:30",
    assignedTo: "Abdurahmon",
    dueDate: "02.08.2025",
    dueISO: "2025-08-02",
    daysLabel: "2 kun qoldi",
    daysColor: "red",
    active: true,
  },
];

export const categories = ["Dars", "Loyiha", "Shaxsiy", "Boshqa"];
