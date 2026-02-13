import { useOutletContext } from 'react-router-dom';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    Radar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis,
    PieChart, Pie, Cell,
    RadialBarChart, RadialBar,
    ComposedChart, Bar, Line
} from 'recharts';
import {
    FiActivity,
    FiBarChart2,
    FiCalendar,
    FiDatabase,
    FiZap,
    FiTrendingUp,
    FiTarget,
    FiPieChart
} from 'react-icons/fi';
import {
    BiRadar
} from 'react-icons/bi';
import StatCard from '../components/StatCard';
import ChartCard from '../components/ChartCard';
import LoadingSkeleton from '../components/LoadingSkeleton';

const Dashboard = () => {
    const { data, loading, error } = useOutletContext();

    if (loading) {
        return (
            <div className="space-y-6 animate-fade-in-up pb-12">
                <div className="mb-8">
                    <div className="h-10 w-64 bg-slate-200 rounded skeleton mb-3"></div>
                    <div className="h-6 w-96 bg-slate-200 rounded skeleton"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <LoadingSkeleton variant="stat-card" count={4} />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                    <LoadingSkeleton variant="chart" count={3} />
                </div>

                <LoadingSkeleton variant="chart" count={1} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex flex-col items-center justify-center h-[60vh] text-center">
                <div className="glass-card p-8 max-w-md">
                    <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <FiActivity className="w-8 h-8 text-red-600" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-2">Error Loading Data</h3>
                    <p className="text-slate-600">{error}</p>
                </div>
            </div>
        );
    }

    if (!data) return null;

    // --- Data Preparation ---

    // Radar Chart Data (System Performance Metrics)
    const maeScore = Math.max(0, 100 - (data.metrics.MAE * 5));
    const rmseScore = Math.max(0, 100 - (data.metrics.RMSE * 5));
    const radarData = [
        { subject: 'Accuracy', A: maeScore, fullMark: 100 },
        { subject: 'Reliability', A: rmseScore, fullMark: 100 },
        { subject: 'Efficiency', A: 85, fullMark: 100 },
        { subject: 'Sustainability', A: 70, fullMark: 100 },
        { subject: 'Peak Mgmt', A: 90, fullMark: 100 },
    ];

    // Pie Chart Data (Energy Mix)
    const pieData = [
        { name: 'Solar', value: 35, color: '#f59e0b' },
        { name: 'Wind', value: 25, color: '#0ea5e9' },
        { name: 'Hydro', value: 20, color: '#3b82f6' },
        { name: 'Nuclear', value: 15, color: '#8b5cf6' },
        { name: 'Fossil', value: 5, color: '#64748b' },
    ];

    // Radial Bar (Grid Health Score)
    const healthScore = [{
        name: 'Grid Health',
        uv: 92,
        fill: '#10b981'
    }];

    // Recent data for composed chart
    const recentData = data.chartData.slice(-42, -12);

    return (
        <div className="space-y-8 animate-fade-in-up pb-12">
            {/* Header Section */}
            <header className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
                <div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-2">
                        Energy <span className="text-gradient">Dashboard</span>
                    </h1>
                    <p className="text-slate-600 text-base md:text-lg">
                        Real-time system overview and multi-dimensional analysis
                    </p>
                </div>
                <div className="glass-card px-4 py-2.5 flex items-center gap-2 self-start md:self-auto">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                    <span className="text-sm font-semibold text-slate-700">System Online</span>
                </div>
            </header>

            {/* KPI Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                <StatCard
                    icon={FiTarget}
                    label="Model Accuracy"
                    value={data.metrics.MAE.toFixed(2)}
                    trend="MAE"
                    trendValue="Excellent"
                    color="green"
                    animated={true}
                />

                <StatCard
                    icon={FiActivity}
                    label="Forecast Error"
                    value={data.metrics.RMSE.toFixed(2)}
                    trend="RMSE"
                    trendValue="Stable"
                    color="blue"
                    animated={true}
                />

                <StatCard
                    icon={FiDatabase}
                    label="Data Points"
                    value="43.8k"
                    trendValue="Hourly Records"
                    color="purple"
                    animated={false}
                />

                <StatCard
                    icon={FiZap}
                    label="Health Score"
                    value="98%"
                    trendValue="Optimal Operation"
                    color="amber"
                    animated={false}
                />
            </div>

            {/* Visualization Grid - Radar, Pie, Radial */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                {/* Radar Chart */}
                <ChartCard
                    title="System Performance"
                    icon={BiRadar}
                    height="320px"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis
                                dataKey="subject"
                                tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }}
                            />
                            <PolarRadiusAxis
                                angle={30}
                                domain={[0, 100]}
                                tick={false}
                                axisLine={false}
                            />
                            <Radar
                                name="System"
                                dataKey="A"
                                stroke="#0ea5e9"
                                fill="#0ea5e9"
                                fillOpacity={0.5}
                                strokeWidth={2}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '12px'
                                }}
                            />
                        </RadarChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Pie Chart */}
                <ChartCard
                    title="Energy Mix"
                    icon={FiPieChart}
                    height="320px"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={60}
                                outerRadius={90}
                                paddingAngle={4}
                                dataKey="value"
                            >
                                {pieData.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={entry.color} />
                                ))}
                            </Pie>
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '12px'
                                }}
                            />
                            <Legend
                                verticalAlign="bottom"
                                height={36}
                                iconSize={10}
                                wrapperStyle={{ fontSize: '11px', fontWeight: 500 }}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartCard>

                {/* Radial Bar */}
                <ChartCard
                    title="Grid Reliability"
                    icon={FiZap}
                    height="320px"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <RadialBarChart
                            cx="50%"
                            cy="50%"
                            innerRadius="60%"
                            outerRadius="90%"
                            barSize={16}
                            data={healthScore}
                            startAngle={180}
                            endAngle={0}
                        >
                            <RadialBar
                                minAngle={15}
                                background
                                clockWise
                                dataKey="uv"
                                cornerRadius={8}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '12px'
                                }}
                            />
                        </RadialBarChart>
                    </ResponsiveContainer>
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-4 text-center pointer-events-none">
                        <p className="text-5xl font-bold text-emerald-500">92</p>
                        <p className="text-xs text-slate-500 font-semibold mt-1">Score</p>
                    </div>
                </ChartCard>
            </div>

            {/* Main Timeline & Composed Chart */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
                {/* Main Area Chart (2/3 width) */}
                <div className="lg:col-span-2">
                    <ChartCard
                        title="Forecast Timeline"
                        subtitle="Historical data, predictions, and future outlook"
                        icon={FiCalendar}
                        height="400px"
                    >
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={data.chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="colorHistory" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#64748b" stopOpacity={0.15} />
                                        <stop offset="95%" stopColor="#64748b" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorPred" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="colorFuture" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#10b981" stopOpacity={0.3} />
                                        <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                                <XAxis
                                    dataKey="date"
                                    stroke="#94a3b8"
                                    tick={{ fontSize: 11 }}
                                    tickFormatter={(str) => {
                                        const d = new Date(str);
                                        return d.toLocaleDateString(undefined, { month: 'short', year: '2-digit' });
                                    }}
                                />
                                <YAxis stroke="#94a3b8" tick={{ fontSize: 11 }} />
                                <Tooltip
                                    contentStyle={{
                                        backgroundColor: '#ffffff',
                                        border: '1px solid #e2e8f0',
                                        borderRadius: '8px',
                                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
                                        fontSize: '12px'
                                    }}
                                    itemStyle={{ color: '#334155', fontSize: '12px' }}
                                />
                                <Legend verticalAlign="top" height={36} iconSize={12} wrapperStyle={{ fontSize: '12px' }} />
                                <Area
                                    type="monotone"
                                    dataKey="history"
                                    stackId="1"
                                    stroke="#94a3b8"
                                    fill="url(#colorHistory)"
                                    strokeWidth={2}
                                    name="History"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="testPred"
                                    stackId="2"
                                    stroke="#0ea5e9"
                                    fill="url(#colorPred)"
                                    strokeWidth={2}
                                    name="AI Prediction"
                                />
                                <Area
                                    type="monotone"
                                    dataKey="future"
                                    stackId="3"
                                    stroke="#10b981"
                                    fill="url(#colorFuture)"
                                    strokeWidth={2}
                                    name="Future Outlook"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </ChartCard>
                </div>

                {/* Composed Chart (1/3 width) */}
                <ChartCard
                    title="Recent Load Profile"
                    subtitle="Last 30 periods"
                    icon={FiBarChart2}
                    height="400px"
                >
                    <ResponsiveContainer width="100%" height="100%">
                        <ComposedChart data={recentData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid stroke="#f1f5f9" vertical={false} />
                            <XAxis dataKey="date" hide />
                            <YAxis yAxisId="left" stroke="#94a3b8" hide />
                            <YAxis yAxisId="right" orientation="right" stroke="#94a3b8" hide />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: '#ffffff',
                                    border: '1px solid #e2e8f0',
                                    borderRadius: '8px',
                                    fontSize: '12px'
                                }}
                            />
                            <Bar
                                yAxisId="left"
                                dataKey="history"
                                barSize={10}
                                fill="#6366f1"
                                radius={[4, 4, 0, 0]}
                                name="Consumption"
                            />
                            <Line
                                yAxisId="right"
                                type="monotone"
                                dataKey="history"
                                stroke="#fbbf24"
                                strokeWidth={2}
                                dot={false}
                                strokeDasharray="3 3"
                                name="Trend"
                            />
                        </ComposedChart>
                    </ResponsiveContainer>
                </ChartCard>
            </div>

            {/* Info Footer */}
            <div className="glass-card p-4 flex flex-wrap items-center justify-between gap-4 text-sm">
                <div className="flex items-center gap-2 text-slate-600">
                    <FiTrendingUp className="w-4 h-4 text-emerald-500" />
                    <span>All systems operational</span>
                </div>
                <div className="text-slate-500 font-mono text-xs">
                    Last updated: {new Date().toLocaleString()}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
