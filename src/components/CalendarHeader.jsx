const CalendarHeader = ({ currentDate, onPrev, onNext }) => (
  <div className="calendar-header">
    <button onClick={onPrev} className="nav-btn prev-btn">⟵</button>
    <h2 className="month-label">{currentDate.format("MMMM YYYY")}</h2>
    <button onClick={onNext} className="nav-btn next-btn">⟶</button>
  </div>
);

export default CalendarHeader;
