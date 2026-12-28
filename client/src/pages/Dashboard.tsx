import { useState } from 'react';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { forwardRef } from "react";

const CustomInput = forwardRef(({ value, onClick }: any, ref: any) => (
  <input
    ref={ref}
    value={value}
    onClick={onClick}
    readOnly
    placeholder="Select date range"
  />
));

// ---- Core data (swap these for real API data later) ----

const properties = [
  { name: 'Beach Villa', units: 5, status: 'Occupied' },
  { name: 'City Studio', units: 1, status: 'Occupied' },
  { name: 'Mountain Loft', units: 1, status: 'Occupied' },
  { name: 'Downtown Suite', units: 1, status: 'Occupied' },
  { name: 'Garden Flat', units: 3, status: 'Occupied' },
  { name: 'Harbor Apartment', units: 1, status: 'Vacant' },
  { name: 'Mountain Loft', units: 1, status: 'Occupied' },
  { name: 'Downtown Suite', units: 1, status: 'Occupied' },
  { name: 'Garden Flat', units: 3, status: 'Occupied' },
   { name: 'Garden Flat', units: 3, status: 'Occupied' },
  { name: 'Harbor Apartment', units: 1, status: 'Vacant' },
  { name: 'Mountain Loft', units: 1, status: 'Occupied' },
  { name: 'Downtown Suite', units: 1, status: 'Occupied' },
  { name: 'Garden Flat', units: 3, status: 'Occupied' },
];

const occupiedUnits = properties.filter(p => p.status === 'Occupied').length;
const vacantUnits = properties.length - occupiedUnits;
const monthlyRevenue = 20320;
const revenueDelta = 12.4;

const summaryStats = [
  {
    title: 'Total Properties',
    value: String(properties.length),
    subtitle: '+2 this quarter',
    icon: 'house-door',
    color: '#eed9aa'
  },
  {
    title: 'Occupied Units',
    value: String(occupiedUnits),
    subtitle: `of ${properties.length} total`,
    icon: 'person-check',
    color: '#f5d8d2'
  },
  {
    title: 'Vacant Units',
    value: String(vacantUnits),
    subtitle: `${Math.round((vacantUnits / properties.length) * 100)}% vacancy rate`,
    icon: 'door-open',
    color: '#d8c4b3'
  },
  {
    title: 'Monthly Revenue',
    value: `SAR ${monthlyRevenue.toLocaleString()}`,
    subtitle: 'vs last month',
    icon: 'cash-coin',
    color: '#e3ddc9',
    delta: `+${revenueDelta}%`
  }
];

// 12 months of revenue, roughly matching a seasonal dip/rise shape
const revenueSeries = [
  { month: 'Jan', value: 11200 },
  { month: 'Feb', value: 9800 },
  { month: 'Mar', value: 13400 },
  { month: 'Apr', value: 15600 },
  { month: 'May', value: 12900 },
  { month: 'Jun', value: 14100 },
  { month: 'Jul', value: 16800 },
  { month: 'Aug', value: 15200 },
  { month: 'Sep', value: 14700 },
  { month: 'Oct', value: 16400 },
  { month: 'Nov', value: 17600 },
  { month: 'Dec', value: 20320 }
];

const occupancyRate = Math.round((occupiedUnits / properties.length) * 100 * 10) / 10;

const recentTransactions = [
  { guest: 'Lina', detail: 'Beach Villa, Unit 3B', amount: 2400, date: 'Today, 09:14' },
  { guest: 'Omar', detail: 'City Studio, Unit 1A', amount: 1850, date: 'Today, 08:30' },
  { guest: 'Maha', detail: 'Mountain Loft, Unit 2C', amount: 3100, date: 'Yesterday, 16:45' },
  { guest: 'Nabil', detail: 'Downtown Suite, Unit 2D', amount: -2200, date: 'May 6, 11:20' }
];

const maintenanceRequests = [
  { title: 'Leaking pipe under sink', detail: 'Beach Villa, Unit 3B - MR-041', status: 'In Progress' },
  { title: 'Circuit breaker tripping', detail: 'City Studio, Unit 1A - MR-039', status: 'Pending' },
  { title: 'AC not cooling property', detail: 'Mountain Loft, Unit 2C - MR-037', status: 'Completed' },
  { title: 'Broken door handle', detail: 'Downtown Suite, Unit 2D - MR-033', status: 'Pending' }
];

const featuredProperty = {
  name: 'Beach Villa',
  tenant: 'Lina Haddad',
  leaseEnds: 'Dec 31, 2026',
  monthlyRent: ' 2,850',
  propertyTax: ' 4,200 / yr',
  maintenance: ' 320 / mo',
  occupancy: '98%',
  status: 'Occupied'
};

const bookings = [
  { guest: 'Lina', property: 'Beach Villa', CheckIn: '2026-07-11', CheckOut: '2026-07-15' },
  { guest: 'Omar', property: 'City Studio', CheckIn: '2026-07-12', CheckOut: '2026-07-16' },
  { guest: 'Maha', property: 'Mountain Loft', CheckIn: '2026-07-13', CheckOut: '2026-07-17' },
  { guest: 'Nabil', property: 'Downtown Suite', CheckIn: '2026-07-15', CheckOut: '2026-07-19' }
];

// ---- Small inline chart helpers (no extra dependency required) ----

function RevenueChart({ data }: { data: { month: string; value: number }[] }) {
  const width = 720;
  const height = 220;
  const padding = 24;
  const max = Math.max(...data.map(d => d.value));
  const min = Math.min(...data.map(d => d.value));
  const range = max - min || 1;

  const points = data.map((d, i) => {
    const x = padding + (i / (data.length - 1)) * (width - padding * 2);
    const y = height - padding - ((d.value - min) / range) * (height - padding * 2);
    return { x, y, ...d };
  });

  const linePath = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
    .join(' ');

  const areaPath =
    `${linePath} L ${points[points.length - 1].x} ${height - padding} L ${points[0].x} ${height - padding} Z`;

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="revenue-svg" preserveAspectRatio="none">
      <defs>
        <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E6C982" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#E6C982" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d={areaPath} fill="url(#revenueFill)" />
      <path d={linePath} fill="none" stroke="#AE9C8B" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      {points.map((p, i) => (
        <circle
          key={i}
          cx={p.x}
          cy={p.y}
          r={i === points.length - 1 ? 6 : 3}
          fill={i === points.length - 1 ? '#131212' : '#AE9C8B'}
        />
      ))}
    </svg>
  );
}

function OccupancyDonut({ rate }: { rate: number }) {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (rate / 100) * circumference;

  return (
    <svg viewBox="0 0 180 180" className="donut-svg">
      <circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(114, 247, 6, 0.12)" strokeWidth="16" />
      <circle
        cx="90"
        cy="90"
        r={radius}
        fill="none"
        stroke="#57eb47"
        strokeWidth="16"
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        transform="rotate(-90 90 90)"
      />
      <text x="90" y="86" textAnchor="middle" className="donut-value">{rate}%</text>
      <text x="90" y="106" textAnchor="middle" className="donut-label">occupied</text>
    </svg>
  );
}

export default function Dashboard() {
  const [selectedType, setSelectedType] = useState<'checkin' | 'checkout'>('checkin');
  const [dateRange, setDateRange] = useState<[Date | null, Date | null]>([null, null]);
  const [startDate, endDate] = dateRange;
  const [propertyIndex, setPropertyIndex] = useState(0);

  const visibleRecords = bookings.filter((record) => {
    const selectedDate = new Date(selectedType === 'checkin' ? record.CheckIn : record.CheckOut);
    if (startDate && selectedDate < startDate) return false;
    if (endDate && selectedDate > endDate) return false;
    return true;
  });

  return (
    <div>
      <div className="dashboard-header">
        <div>
          <h1>Hello, Ahmed!</h1>
          <p className="panel-subtitle">Explore information and activity about your properties</p>
        </div>
        <div className="header-actions">
          <div className="search-bar">
            <i className="bi bi-search"></i>
            <input type="text" placeholder="Search properties, tenants..." />
          </div>
          <button className="icon-btn">
            <i className="bi bi-chat"></i>
          </button>
          <button className="icon-btn">
            <i className="bi bi-bell"></i>
            <span className="notification-dot"></span>
          </button>
          <div className="header-avatar">
            <div className="avatar-circle">AH</div>
            <span>Ahmed</span>
          </div>
        </div>
      </div>

      <div className="panel summary-panel">
        <div className="cards">
          {summaryStats.map((stat) => (
            <div key={stat.title} className="stat-card">
              <div className="stat-card-icon">
                <i className={`bi bi-${stat.icon}`}></i>
              </div>
              <div className="stat-card-body">
                <span>{stat.title}</span>
                <p>{stat.value}</p>
                <small>
                  {stat.delta && <span className="delta-chip">{stat.delta}</span>} {stat.subtitle}
                </small>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="panel revenue-panel">
          <div className="panel-header">
            <div>
              <h2>Revenue Analytics</h2>
              <p className="revenue-total">SAR {monthlyRevenue.toLocaleString()}</p>
            </div>
            <span className="delta-chip positive">+{revenueDelta}% vs last month</span>
          </div>
          <RevenueChart data={revenueSeries} />
          <div className="revenue-months">
            {revenueSeries.map((d) => (
              <span key={d.month}>{d.month}</span>
            ))}
          </div>
        </div>

        <div className="panel donut-card">
          <h2>Occupancy Rate</h2>
          <p className="donut-delta">+2.1% vs last month</p>
          <OccupancyDonut rate={occupancyRate} />
          <div className="donut-footer">
            <div>
              <strong>{occupiedUnits}</strong>
              <span>Occupied</span>
            </div>
            <div>
              <strong>{vacantUnits}</strong>
              <span>Vacant</span>
            </div>
          </div>
        </div>
      </div>

      <div className="dashboard-grid three-col">
        <div className="panel list-panel">
          <div className="panel-header">
            <h2>Recent Transactions</h2>
            <a href="#" className="view-all">View all</a>
          </div>
          <ul className="simple-list">
            {recentTransactions.map((t) => (
              <li key={t.guest}>
                <div className="list-icon">
                  <i className="bi bi-person"></i>
                </div>
                <div className="list-body">
                  <span>{t.guest}</span>
                  <small>{t.detail}</small>
                </div>
                <div className={`list-amount ${t.amount < 0 ? 'negative' : 'positive'}`}>
                  {t.amount < 0 ? '-' : '+'}SAR {Math.abs(t.amount).toLocaleString()}
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel list-panel">
          <div className="panel-header">
            <h2>Maintenance Requests</h2>
            <span className="status status-active">{maintenanceRequests.filter(m => m.status !== 'Completed').length} Active</span>
          </div>
          <ul className="simple-list">
            {maintenanceRequests.map((m) => (
              <li key={m.title}>
                <div className="list-icon">
                  <i className="bi bi-tools"></i>
                </div>
                <div className="list-body">
                  <span>{m.title}</span>
                  <small>{m.detail}</small>
                </div>
                <span className={`status status-${m.status.toLowerCase().replace(' ', '-')}`}>{m.status}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="panel property-panel">
          <div className="property-panel-header">
            <span className="status status-occupied">{featuredProperty.status}</span>
            <div className="property-nav">
              <button onClick={() => setPropertyIndex((i) => Math.max(0, i - 1))}>
                <i className="bi bi-chevron-left"></i>
              </button>
              <button onClick={() => setPropertyIndex((i) => i + 1)}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
          <div className="property-image">
            <i className="bi bi-house-door"></i>
          </div>
          <div className="property-info-grid">
            <div>
              <small>Tenant</small>
              <p>{featuredProperty.tenant}</p>
            </div>
            <div>
              <small>Lease Ends</small>
              <p>{featuredProperty.leaseEnds}</p>
            </div>
            <div>
              <small>Monthly Rent</small>
              <p>SAR {featuredProperty.monthlyRent}</p>
            </div>
            <div>
              <small>Property Tax</small>
              <p>SAR {featuredProperty.propertyTax}</p>
            </div>
            <div>
              <small>Maintenance</small>
              <p>SAR {featuredProperty.maintenance}</p>
            </div>
            <div>
              <small>Occupancy</small>
              <p>{featuredProperty.occupancy}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="panel">
        <div className="panel-header">
          <h2>Check-in / Check-out List</h2>
          <div className="filters">
            <label>
              Date Range
              <DatePicker
                selectsRange={true}
                startDate={startDate}
                endDate={endDate}
                onChange={(update) => setDateRange(update)}
                isClearable
                customInput={<CustomInput />}
              />
            </label>
          </div>
        </div>
        <table>
          <thead>
            <tr>
              <th>Guest</th>
              <th>Property</th>
              <th>Check-in</th>
              <th>Check-out</th>
            </tr>
          </thead>
          <tbody>
            {visibleRecords.length > 0 ? (
              visibleRecords.map((record) => (
                <tr key={record.guest}>
                  <td>{record.guest}</td>
                  <td>{record.property}</td>
                  <td>{record.CheckIn}</td>
                  <td>{record.CheckOut}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={4} className="empty-state">No records found</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
