# Task Manager

React + Vite clone of the Task Manager UI (Uzbek).

## Run it

npm install
npm run dev

Then open the printed local URL (usually http://localhost:5173).

## What's wired up

- Sidebar nav (Barcha vazifalar / Faol vazifalar / Bajarilganlar / Mening vazifalarim) filters the table by status/assignee
- Kategoriyalar list filters by category and shows live counts
- Tabs (Barchasi / Faol / Faol emas), search box, and the Holat toggle all update the table live
- "+ Yangi vazifa qo'shish" opens a form to add a task; the pencil icon opens the same form pre-filled to edit; the trash icon deletes (with a confirm)
- New/edited tasks compute their own "N kun qoldi" label from the real due date; the six seed rows keep the dates from the original mockup
- Bottom reminder toast shows the most urgent active task and can be dismissed; the header switch mutes it; Kalendar/Sozlamalar are placeholder pages
- Fully responsive: on mobile the sidebar becomes a slide-in drawer (hamburger menu), tasks render as cards, and the toolbar/search/button stack to full width
