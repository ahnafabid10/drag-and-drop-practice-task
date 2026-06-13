"use client";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/daygrid";
import interactionPlugin from "@fullcalendar/interaction";
import type { DateClickArg } from "@fullcalendar/interaction";

export default function Calendar() {
  const handleDateClick = (arg: DateClickArg) => {
    alert(arg.dateStr);
  };

  return (
    <FullCalendar
      plugins={[dayGridPlugin, interactionPlugin]}
      initialView="dayGridMonth"
      dateClick={handleDateClick}
      weekends={true}
      events={[
        { title: "Meeting", date: new Date().toISOString().split("T")[0] },
        { title: "Project Deadline", date: "2026-06-15" },
      ]}
      headerToolbar={{
        left: "prev,next today",
        center: "title",
        right: "dayGridMonth,dayGridWeek,dayGridDay",
      }}
      editable={true}
      selectable={true}
      selectMirror={true}
      dayMaxEvents={true}
      height="auto"
    />
  );
}
