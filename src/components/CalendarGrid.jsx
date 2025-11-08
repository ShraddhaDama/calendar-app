import dayjs from "dayjs";

const CalendarGrid = ({ currentDate, events }) => {
  const startOfMonth = currentDate.startOf("month");
  const endOfMonth = currentDate.endOf("month");
  const startDay = startOfMonth.day();
  const totalDays = endOfMonth.date();

  const days = [];

  // Empty slots before first date
  for (let i = 0; i < startDay; i++) {
    days.push(<div key={`empty-${i}`} className="empty-cell"></div>);
  }

  // Dates of month
  for (let d = 1; d <= totalDays; d++) {
    const dateStr = currentDate.date(d).format("YYYY-MM-DD");
    const dayEvents = events.filter((e) => e.date === dateStr);
    const isToday = currentDate.date(d).isSame(dayjs(), "day");

    days.push(
      <div key={d} className={`calendar-cell ${isToday ? "today" : ""}`}>
        <span className="date-number">{d}</span>

        <div className="event-list">
          {dayEvents.length > 0 ? (
            dayEvents.map((event, i) => (
              <div
                key={i}
                className={`event-chip color-${(i % 4) + 1}`}
                title={`${event.title} at ${event.time}`}
              >
                {event.title}
              </div>
            ))
          ) : (
            <span className="no-event">—</span>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="calendar-grid">
      {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((d) => (
        <div key={d} className="day-name">{d}</div>
      ))}
      {days}
    </div>
  );
};

export default CalendarGrid;
