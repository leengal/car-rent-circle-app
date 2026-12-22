import {
  ArrowDownRight,
  ArrowUpRight,
  CarFront,
  Calendar,
  Clock,
  ChevronDown,
  SlidersHorizontal,
} from 'lucide-react';
import {
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

/* ====== بيانات وهمية ====== */
const hireCancelData = [
  { name: 'Total Hired', value: 54, color: '#1D6FF2' },
  { name: 'Total Canceled', value: 20, color: '#22C55E' },
  { name: 'Total Pending', value: 26, color: '#EF4444' },
];

const carStatusData = [
  {
    no: '01',
    carNo: '6465',
    driver: 'Alex Noman',
    avatar: 'https://i.pravatar.cc/40?img=11',
    status: 'Completed',
    statusColor: 'bg-green-500',
    earning: '$ 35.44',
  },
  {
    no: '02',
    carNo: '5665',
    driver: 'Razib Rahman',
    avatar: 'https://i.pravatar.cc/40?img=12',
    status: 'Pending',
    statusColor: 'bg-blue-500',
    earning: '$ 0.00',
  },
  {
    no: '03',
    carNo: '1755',
    driver: 'Luke Norton',
    avatar: 'https://i.pravatar.cc/40?img=13',
    status: 'In route',
    statusColor: 'bg-red-500',
    earning: '$ 23.50',
  },
];

const earningData = [
  { month: 'May', thisYear: 180000, lastYear: 120000 },
  { month: 'Jun', thisYear: 240000, lastYear: 180000 },
  { month: 'Jul', thisYear: 160000, lastYear: 130000 },
  { month: 'Aug', thisYear: 230000, lastYear: 140000 },
  { month: 'Sep', thisYear: 250000, lastYear: 190000 },
  { month: 'Oct', thisYear: 210000, lastYear: 140000 },
];

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
      {/* ===================== العمود الأيسر ===================== */}
      <div className="xl:col-span-1 space-y-6">
        <div>
          <h2 className="text-lg font-bold text-gray-800">Todays Statistics</h2>
          <p className="text-xs text-gray-400 mt-1">
            Tue, 14 Nov, 2022, 11.30 AM
          </p>
        </div>

        {/* Income */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Income</span>
            <span className="text-[11px] bg-gray-100 text-gray-500 px-2 py-1 rounded">
              Today
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-2xl font-bold text-gray-900">
              $ 9460.00
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-red-500">
              <ArrowDownRight size={14} /> 1.5%
            </span>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Compared to $9940 yesterday
          </p>

          <div className="flex items-center justify-between mt-3 text-xs">
            <span className="text-gray-500">Last week Income</span>
            <span className="font-semibold text-gray-700">$25658.00</span>
          </div>
        </div>

        {/* Expenses */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">Expences</span>
            <span className="text-[11px] bg-gray-100 text-gray-500 px-2 py-1 rounded">
              Today
            </span>
          </div>

          <div className="flex items-center justify-between mt-4">
            <span className="text-2xl font-bold text-gray-900">
              $ 5660.00
            </span>
            <span className="flex items-center gap-1 text-xs font-medium text-green-500">
              <ArrowUpRight size={14} /> 2.5%
            </span>
          </div>

          <p className="text-xs text-gray-400 mt-2">
            Compared to $5240 yesterday
          </p>

          <div className="flex items-center justify-between mt-3 text-xs">
            <span className="text-gray-500">Last week expences</span>
            <span className="font-semibold text-gray-700">$22658.00</span>
          </div>
        </div>

        {/* Hire vs Cancel */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-gray-600">
              Hire vs Cancel
            </span>
            <span className="text-[11px] bg-gray-100 text-gray-500 px-2 py-1 rounded">
              Today
            </span>
          </div>

          <div className="flex justify-center my-4">
            <PieChart width={180} height={180}>
              <Pie
                data={hireCancelData}
                cx="50%"
                cy="50%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={2}
                dataKey="value"
                stroke="none"
              >
                {hireCancelData.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </div>

          <div className="space-y-2 text-xs">
            {hireCancelData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-gray-600">{item.name}</span>
                </div>
                <span className="font-semibold text-gray-800 flex items-center gap-1">
                  {item.value}%
                  {item.name === 'Total Pending' ? (
                    <ArrowDownRight size={12} className="text-red-500" />
                  ) : (
                    <ArrowUpRight size={12} className="text-green-500" />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===================== العمود الأيمن ===================== */}
      <div className="xl:col-span-2 space-y-6">
        {/* Car Availability */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">
            Car Availability
          </h3>

          <div className="flex flex-wrap items-center gap-3">
            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600">
              <CarFront size={16} className="text-gray-400" />
              <select className="bg-transparent focus:outline-none text-gray-600">
                <option>Car number</option>
                <option>6465</option>
                <option>5665</option>
                <option>1755</option>
              </select>
              <ChevronDown size={14} className="text-gray-400" />
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600">
              <Calendar size={16} className="text-gray-400" />
              <input
                type="text"
                defaultValue="Nov 20, 2022"
                className="bg-transparent focus:outline-none w-28 text-gray-600"
              />
            </div>

            <div className="flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-2.5 text-sm text-gray-600">
              <Clock size={16} className="text-gray-400" />
              <select className="bg-transparent focus:outline-none text-gray-600">
                <option>10 AM</option>
                <option>11 AM</option>
                <option>12 PM</option>
              </select>
              <ChevronDown size={14} className="text-gray-400" />
            </div>

            <button className="bg-[#1D6FF2] hover:bg-[#1557C0] text-white text-sm font-medium px-6 py-2.5 rounded-lg transition ml-auto">
              Check
            </button>
          </div>
        </div>

        {/* Live Car Status */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-800">
              Live Car Status
            </h3>
            <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gray-700">
              <SlidersHorizontal size={14} /> Filter
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 border-b">
                  <th className="pb-3 font-medium">No.</th>
                  <th className="pb-3 font-medium">Car no.</th>
                  <th className="pb-3 font-medium">Driver</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Earning</th>
                  <th className="pb-3 font-medium"></th>
                </tr>
              </thead>
              <tbody>
                {carStatusData.map((row) => (
                  <tr key={row.no} className="border-b last:border-0">
                    <td className="py-4 text-gray-500">{row.no}</td>
                    <td className="py-4">
                      <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded text-xs font-medium">
                        {row.carNo}
                      </span>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2">
                        <img
                          src={row.avatar}
                          alt={row.driver}
                          className="w-7 h-7 rounded-full object-cover"
                        />
                        <span className="text-gray-700 font-medium">
                          {row.driver}
                        </span>
                      </div>
                    </td>
                    <td className="py-4">
                      <div className="flex items-center gap-2 text-gray-600">
                        <span
                          className={`w-2.5 h-2.5 rounded-full ${row.statusColor}`}
                        />
                        {row.status}
                      </div>
                    </td>
                    <td className="py-4 text-gray-600">{row.earning}</td>
                    <td className="py-4 text-right">
                      <button className="bg-[#1D6FF2] hover:bg-[#1557C0] text-white text-xs px-4 py-2 rounded-lg transition">
                        Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Earning Summary */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <h3 className="text-sm font-semibold text-gray-800">
              Earning Summary
            </h3>

            <div className="flex items-center gap-4 text-xs text-gray-500">
              <span>Mar 2022 - Oct 2022</span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[#1D6FF2]" />
                Last 6 months
              </span>
              <span className="flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-gray-300" />
                Same period last year
              </span>
            </div>
          </div>

          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart
                data={earningData}
                margin={{ top: 10, right: 10, left: -10, bottom: 0 }}
              >
                <defs>
                  <linearGradient id="colorThis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#1D6FF2" stopOpacity={0.35} />
                    <stop offset="95%" stopColor="#1D6FF2" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F1F1" />

                <XAxis
                  dataKey="month"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fontSize: 11, fill: '#9CA3AF' }}
                  tickFormatter={(v) => `$${v / 1000}k`}
                />
                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="lastYear"
                  stroke="#D1D5DB"
                  strokeDasharray="4 4"
                  fill="none"
                />
                <Area
                  type="monotone"
                  dataKey="thisYear"
                  stroke="#1D6FF2"
                  strokeWidth={2}
                  fill="url(#colorThis)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
}