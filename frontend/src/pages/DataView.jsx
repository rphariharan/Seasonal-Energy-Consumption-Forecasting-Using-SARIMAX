
import { useOutletContext } from 'react-router-dom';
import { Database, Download } from 'lucide-react';

const DataView = () => {
    const { data } = useOutletContext();

    if (!data || !data.chartData) return <div className="p-8 text-center text-secondary">Loading data...</div>;

    const exportCSV = () => {
        // Simple client-side export logic
        const headers = ['Date', 'Historical', 'Test Actual', 'Test Predicted', 'Future Forecast'];
        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + data.chartData.map(row => {
                return [
                    row.date,
                    row.history || '',
                    row.testActual || '',
                    row.testPred || '',
                    row.future || ''
                ].join(",");
            }).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "energy_forecast_data.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="space-y-8 animate-fade-in-up">
            <header className="mb-6 flex justify-between items-end">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Raw <span className="text-secondary opacity-50">/</span> Data</h1>
                    <p className="text-lg text-secondary">Inspect the underlying dataset and model outputs.</p>
                </div>
                <button
                    onClick={exportCSV}
                    className="btn-primary flex items-center gap-2"
                >
                    <Download className="w-4 h-4" />
                    Export CSV
                </button>
            </header>

            <div className="glass-card overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm">
                        <thead className="bg-slate-800/50 text-secondary uppercase tracking-wider text-xs">
                            <tr>
                                <th className="p-4 font-semibold">Date</th>
                                <th className="p-4 font-semibold">Historical (kWh)</th>
                                <th className="p-4 font-semibold text-amber-400">Test Actual</th>
                                <th className="p-4 font-semibold text-blue-400">Test Predicted</th>
                                <th className="p-4 font-semibold text-emerald-400">Future Forecast</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            {data.chartData.map((row, index) => (
                                <tr key={index} className="hover:bg-white/5 transition-colors">
                                    <td className="p-4 text-slate-300 font-mono">
                                        {new Date(row.date).toLocaleDateString(undefined, { year: 'numeric', month: 'short' })}
                                    </td>
                                    <td className="p-4 text-slate-400">{row.history ? row.history.toFixed(2) : '-'}</td>
                                    <td className="p-4 text-amber-200/80">{row.testActual ? row.testActual.toFixed(2) : '-'}</td>
                                    <td className="p-4 text-blue-300 font-medium">{row.testPred ? row.testPred.toFixed(2) : '-'}</td>
                                    <td className="p-4 text-emerald-300 font-medium">{row.future ? row.future.toFixed(2) : '-'}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default DataView;
