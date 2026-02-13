
import { useOutletContext } from 'react-router-dom';
import {
    LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    ScatterChart, Scatter, ZAxis, BarChart, Bar
} from 'recharts';
import { TrendingUp, Sun, Activity, BarChart2 } from 'lucide-react';

const Analytics = () => {
    const { data } = useOutletContext();

    if (!data || !data.analytics) return <div className="p-8 text-center text-secondary">Loading analytics...</div>;

    const { decomposition, correlation, seasonality } = data.analytics;

    // Process Decomposition Data for Recharts
    const decompData = decomposition.dates.map((date, i) => ({
        date,
        trend: decomposition.trend[i],
        seasonal: decomposition.seasonal[i],
        residual: decomposition.residual[i]
    }));

    // Process Seasonality for Bar Chart
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    const seasonData = seasonality.map((val, i) => ({
        month: months[i],
        energy: val
    }));

    return (
        <div className="space-y-8 animate-fade-in-up">
            <header className="mb-6">
                <h1 className="text-3xl font-bold mb-2">Deep Dive <span className="text-secondary opacity-50">/</span> Analytics</h1>
                <p className="text-lg text-secondary">Uncover hidden patterns, seasonal trends, and weather correlations.</p>
            </header>

            {/* Decomposition Grid */}
            <h2 className="text-xl font-semibold flex items-center mb-4">
                <TrendingUp className="w-5 h-5 mr-2 text-accent" />
                Time Series Decomposition
            </h2>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
                {/* Trend */}
                <div className="glass-card p-4">
                    <h3 className="text-sm font-medium text-secondary mb-4 uppercase">Underlying Trend</h3>
                    <div className="h-48">
                        <ResponsiveContainer>
                            <LineChart data={decompData}>
                                <CartesianGrid stroke="#334155" opacity={0.3} vertical={false} />
                                <XAxis dataKey="date" hide />
                                <YAxis domain={['auto', 'auto']} hide />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    formatter={(val) => val.toFixed(1)}
                                />
                                <Line type="monotone" dataKey="trend" stroke="#38bdf8" dot={false} strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Seasonal */}
                <div className="glass-card p-4">
                    <h3 className="text-sm font-medium text-secondary mb-4 uppercase">Seasonal Cycle</h3>
                    <div className="h-48">
                        <ResponsiveContainer>
                            <LineChart data={decompData}>
                                <CartesianGrid stroke="#334155" opacity={0.3} vertical={false} />
                                <XAxis dataKey="date" hide />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    formatter={(val) => val.toFixed(1)}
                                />
                                <Line type="monotone" dataKey="seasonal" stroke="#4ade80" dot={false} strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Residual */}
                <div className="glass-card p-4">
                    <h3 className="text-sm font-medium text-secondary mb-4 uppercase">Irregularities (Noise)</h3>
                    <div className="h-48">
                        <ResponsiveContainer>
                            <LineChart data={decompData}>
                                <CartesianGrid stroke="#334155" opacity={0.3} vertical={false} />
                                <XAxis dataKey="date" hide />
                                <YAxis hide />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    formatter={(val) => val.toFixed(1)}
                                />
                                <Line type="monotone" dataKey="residual" stroke="#f472b6" dot={false} strokeWidth={1} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            {/* Scatter & Bar Row */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

                {/* Correlation */}
                <div className="glass-card p-6">
                    <h2 className="text-xl font-semibold flex items-center mb-6">
                        <Sun className="w-5 h-5 mr-2 text-amber-400" />
                        Temperature vs. Consumption
                    </h2>
                    <div className="h-[300px]">
                        <ResponsiveContainer>
                            <ScatterChart margin={{ top: 20, right: 20, bottom: 20, left: 20 }}>
                                <CartesianGrid stroke="#334155" opacity={0.3} />
                                <XAxis type="number" dataKey="temperature" name="Temp" unit="°C" stroke="#64748b" tick={{ fontSize: 12 }} />
                                <YAxis type="number" dataKey="energy" name="Energy" unit="kWh" stroke="#64748b" tick={{ fontSize: 12 }} />
                                <Tooltip cursor={{ strokeDasharray: '3 3' }} contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }} />
                                <Scatter name="Correlation" data={correlation} fill="#fbbf24" fillOpacity={0.6} />
                            </ScatterChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-sm text-secondary mt-4 text-center">
                        Observe the U-shaped curve: Energy usage rises in extreme cold (Heating) and heat (Usage).
                    </p>
                </div>

                {/* Seasonality */}
                <div className="glass-card p-6">
                    <h2 className="text-xl font-semibold flex items-center mb-6">
                        <BarChart2 className="w-5 h-5 mr-2 text-indigo-400" />
                        Average Monthly Profile
                    </h2>
                    <div className="h-[300px]">
                        <ResponsiveContainer>
                            <BarChart data={seasonData}>
                                <CartesianGrid stroke="#334155" opacity={0.3} vertical={false} />
                                <XAxis dataKey="month" stroke="#64748b" tick={{ fontSize: 12 }} />
                                <YAxis stroke="#64748b" tick={{ fontSize: 12 }} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#1e293b', border: '1px solid #334155' }}
                                    cursor={{ fill: 'rgba(255,255,255,0.05)' }}
                                />
                                <Bar dataKey="energy" fill="url(#colorBar)" radius={[4, 4, 0, 0]}>
                                    {seasonData.map((entry, index) => (
                                        <cell key={`cell-${index}`} fill={index === 0 || index === 6 ? '#818cf8' : '#6366f1'} />
                                    ))}
                                </Bar>
                                <defs>
                                    <linearGradient id="colorBar" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#818cf8" stopOpacity={0.8} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0.8} />
                                    </linearGradient>
                                </defs>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <p className="text-sm text-secondary mt-4 text-center">
                        Identifies peak consumption months to aid in resource planning.
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Analytics;
