import { useMemo, useRef, useState, ChangeEvent } from 'react';
import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';

const apartments = [
  "Beach Villa",
  "City Studio",
  "Mountain Loft",
  "Downtown Suite"
];

const displayYear = 2026;

const monthOptions = Array.from({ length: 12 }, (_, index) => {
  const date = new Date(displayYear, index, 1);
  return {
    label: date.toLocaleString('default', { month: 'long', year: 'numeric' }),
    value: `${displayYear}-${String(index + 1).padStart(2, '0')}`
  };
});

// Each entry represents a single event chip on the calendar.
// type drives both color and icon: 'checkin' | 'checkout' | 'confirmed'
const events = [
  { id: 'e1', title: 'Sara', property: 'City Studio', date: '2026-06-08', type: 'checkin' },
  { id: 'e2', title: 'Ahmed', property: 'Beach Villa', date: '2026-06-10', type: 'checkin' },
  { id: 'e3', title: 'Lina', property: 'Beach Villa', date: '2026-06-15', type: 'checkout' },
  { id: 'e4', title: 'Rami', property: 'Mountain Loft', date: '2026-06-18', type: 'checkin' },
  { id: 'e5', title: 'Omar', property: 'City Studio', date: '2026-06-23', type: 'checkin' },
  { id: 'e6', title: 'Sara', property: 'City Studio', date: '2026-06-26', type: 'checkout' },
  { id: 'e7', title: 'Maha', property: 'Mountain Loft', date: '2026-06-12', type: 'confirmed' },
  { id: 'e8', title: 'Nabil', property: 'Downtown Suite', date: '2026-06-20', type: 'confirmed' }
];

const typeMeta: Record<string, { label: string; icon: string }> = {
  checkin: { label: 'Check-in', icon: 'bi-box-arrow-in-right' },
  checkout: { label: 'Check-out', icon: 'bi-box-arrow-right' },
  confirmed: { label: 'Confirmed', icon: 'bi-people' }
};

function buildMonthMatrix(year: number, month: number) {
  const firstDay = new Date(year, month, 1);
  const startOffset = firstDay.getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const daysInPrevMonth = new Date(year, month, 0).getDate();

  const cells: { day: number; inMonth: boolean; date: Date }[] = [];

  for (let i = startOffset - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    cells.push({ day, inMonth: false, date: new Date(year, month - 1, day) });
  }
  for (let day = 1; day <= daysInMonth; day++) {
    cells.push({ day, inMonth: true, date: new Date(year, month, day) });
  }
  while (cells.length % 7 !== 0) {
    const day = cells.length - (startOffset + daysInMonth) + 1;
    cells.push({ day, inMonth: false, date: new Date(year, month + 1, day) });
  }

  const weeks: typeof cells[] = [];
  for (let i = 0; i < cells.length; i += 7) {
    weeks.push(cells.slice(i, i + 7));
  }
  return weeks;
}

function isSameDate(a: Date, b: Date) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

export default function Calendar() {
  const calendarRef = useRef<any>(null);

  const [selectedApartment, setSelectedApartment] = useState(apartments[0]);
  const [selectedMonth, setSelectedMonth] = useState(`${displayYear}-06`);
  const [viewDate, setViewDate] = useState(new Date(displayYear, 5, 1));
  const [title, setTitle] = useState('June 2026');
  const [activeView, setActiveView] = useState<'month' | 'week' | 'list'>('month');

  const today = new Date();

  const handleMonthChange = (e: ChangeEvent<HTMLSelectElement>) => {
    const value = e.target.value;
    setSelectedMonth(value);
    const [year, month] = value.split('-').map(Number);
    const target = new Date(year, month - 1, 1);
    calendarRef.current?.getApi().gotoDate(target);
  };

  const goPrev = () => calendarRef.current?.getApi().prev();
  const goNext = () => calendarRef.current?.getApi().next();
  const goToday = () => calendarRef.current?.getApi().today();

  const goToDate = (date: Date) => {
    calendarRef.current?.getApi().gotoDate(date);
  };

  const handleDatesSet = (arg: any) => {
    setTitle(arg.view.title);
    setViewDate(arg.view.currentStart);
    const y = arg.view.currentStart.getFullYear();
    const m = arg.view.currentStart.getMonth();
    setSelectedMonth(`${y}-${String(m + 1).padStart(2, '0')}`);
  };

  const calendarEvents = useMemo(
    () =>
      events.map((e) => ({
        id: e.id,
        title: e.title,
        start: e.date,
        allDay: true,
        // Neutralize FullCalendar's default blue event theme so our
        // custom eventContent chip (below) is the only thing visible —
        // otherwise FullCalendar's own .fc-event wrapper paints a
        // background/border behind our content.
        backgroundColor: 'transparent',
        borderColor: 'transparent',
        textColor: 'inherit',
        classNames: [`fc-event-${e.type}`],
        extendedProps: { type: e.type, property: e.property }
      })),
    []
  );

  const monthStats = useMemo(() => {
    const y = viewDate.getFullYear();
    const m = viewDate.getMonth();
    const inMonth = events.filter((e) => {
      const d = new Date(e.date);
      return d.getFullYear() === y && d.getMonth() === m;
    });
    return {
      checkins: inMonth.filter((e) => e.type === 'checkin').length,
      checkouts: inMonth.filter((e) => e.type === 'checkout').length,
      total: inMonth.length
    };
  }, [viewDate]);

  const miniWeeks = useMemo(
    () => buildMonthMatrix(viewDate.getFullYear(), viewDate.getMonth()),
    [viewDate]
  );

  return (
    <div className="calendar-page">
      <div className="panel calendar-sidebar">
        <h1>Calendar</h1>
        <p className="panel-subtitle">View and manage bookings by property.</p>

        <div className="sidebar-field">
          <label>Property</label>
          <select value={selectedApartment} onChange={(e) => setSelectedApartment(e.target.value)}>
            {apartments.map((apartment) => (
              <option key={apartment} value={apartment}>{apartment}</option>
            ))}
          </select>
        </div>

        <div className="sidebar-field">
          <label>Month</label>
          <select value={selectedMonth} onChange={handleMonthChange}>
            {monthOptions.map((option) => (
              <option key={option.value} value={option.value}>{option.label}</option>
            ))}
          </select>
        </div>

        <button className="new-booking-btn">
          <i className="bi bi-plus-lg"></i> New Booking
        </button>

        <div className="mini-calendar">
          <div className="mini-calendar-header">
            <span>{viewDate.toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
            <div className="mini-nav">
              <button onClick={goPrev} aria-label="Previous month">
                <i className="bi bi-chevron-left"></i>
              </button>
              <button onClick={goNext} aria-label="Next month">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
          <div className="mini-grid mini-grid-labels">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
              <span key={i}>{d}</span>
            ))}
          </div>
          {miniWeeks.map((week, wi) => (
            <div className="mini-grid" key={wi}>
              {week.map((cell, ci) => {
                const isToday = isSameDate(cell.date, today);
                return (
                  <button
                    key={ci}
                    className={`mini-day ${cell.inMonth ? '' : 'muted'} ${isToday ? 'today' : ''}`}
                    onClick={() => goToDate(cell.date)}
                  >
                    {cell.day}
                  </button>
                );
              })}
            </div>
          ))}
        </div>

        <div className="view-toggle">
          {(['month', 'week', 'list'] as const).map((v) => (
            <button
              key={v}
              className={activeView === v ? 'active' : ''}
              onClick={() => setActiveView(v)}
            >
              {v.charAt(0).toUpperCase() + v.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="panel calendar-main">
        <div className="calendar-toolbar">
          <div className="toolbar-left">
            <button onClick={goPrev} aria-label="Previous">
              <i className="bi bi-chevron-left"></i>
            </button>
            <button onClick={goNext} aria-label="Next">
              <i className="bi bi-chevron-right"></i>
            </button>
            <button className="today-btn" onClick={goToday}>Today</button>
          </div>
          <div className="toolbar-title">
            <i className="bi bi-calendar3"></i> {title}
          </div>
          <button className="filters-btn">
            <i className="bi bi-sliders"></i> Filters
          </button>
        </div>

        <FullCalendar
          ref={calendarRef}
          plugins={[dayGridPlugin]}
          initialView="dayGridMonth"
          initialDate={`${selectedMonth}-01`}
          headerToolbar={false}
          datesSet={handleDatesSet}
          events={calendarEvents}
          eventContent={(info) => {
            const type = info.event.extendedProps.type as string;
            const meta = typeMeta[type];
            return (
              <div className={`calendar-event event-${type}`}>
                <i className={`bi ${meta.icon}`}></i>
                <div className="calendar-event-text">
                  <span>{info.event.title}</span>
                  <small>{meta.label}</small>
                </div>
              </div>
            );
          }}
          height="auto"
          dayMaxEvents={3}
        />

        <div className="calendar-footer">
          <div className="legend">
            <span className="legend-item">
              <span className="legend-dot checkin"></span> Check-in
            </span>
            <span className="legend-item">
              <span className="legend-dot checkout"></span> Check-out
            </span>
            <span className="legend-item">
              <span className="legend-dot confirmed"></span> Confirmed Booking
            </span>
          </div>
          <div className="footer-stats">
            <div className="stat-chip checkin">
              <i className="bi bi-people"></i> {monthStats.checkins} Check-ins
            </div>
            <div className="stat-chip checkout">
              <i className="bi bi-people"></i> {monthStats.checkouts} Check-outs
            </div>
            <div className="stat-chip total">
              <i className="bi bi-people"></i> {monthStats.total} Total Bookings
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
