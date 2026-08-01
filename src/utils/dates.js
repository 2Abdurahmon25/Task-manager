function pad(n) {
  return String(n).padStart(2, "0");
}

export function formatDMY(date) {
  return `${pad(date.getDate())}.${pad(date.getMonth() + 1)}.${date.getFullYear()}`;
}

export function formatHM(date) {
  return `${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

// Builds the "Qachongacha bajarish kerak" label/color from an ISO date string.
export function computeDueMeta(isoDateStr) {
  const due = new Date(`${isoDateStr}T00:00:00`);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const diffDays = Math.round((due - today) / 86400000);

  let daysLabel;
  let daysColor;
  if (diffDays < 0) {
    daysLabel = `${Math.abs(diffDays)} kun oldin, muddati o'tgan`;
    daysColor = "red";
  } else if (diffDays === 0) {
    daysLabel = "Bugun";
    daysColor = "red";
  } else if (diffDays <= 2) {
    daysLabel = `${diffDays} kun qoldi`;
    daysColor = "red";
  } else if (diffDays <= 5) {
    daysLabel = `${diffDays} kun qoldi`;
    daysColor = "orange";
  } else {
    daysLabel = `${diffDays} kun qoldi`;
    daysColor = "green";
  }

  return { dueDate: formatDMY(due), daysLabel, daysColor };
}
