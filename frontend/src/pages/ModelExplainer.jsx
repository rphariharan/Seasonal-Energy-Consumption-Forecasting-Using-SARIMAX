
import { BookOpen, BrainCircuit, Activity, Layers } from 'lucide-react';

const ModelExplainer = () => {
    return (
        <div className="space-y-8 animate-fade-in-up">
            <header className="mb-6">
                <h1 className="text-3xl font-bold mb-2">Model <span className="text-secondary opacity-50">/</span> Insights</h1>
                <p className="text-lg text-secondary">Understanding the SARIMAX algorithm powering the forecasts.</p>
            </header>

            <div className="glass-card p-8 mb-8 bg-gradient-to-br from-blue-900/20 to-slate-900/20">
                <div className="flex items-start gap-4">
                    <BrainCircuit className="w-12 h-12 text-accent mt-1" />
                    <div>
                        <h2 className="text-2xl font-bold text-white mb-2">What is SARIMAX?</h2>
                        <p className="text-lg text-gray-300 leading-relaxed">
                            <span className="font-bold text-accent">SARIMAX</span> stands for
                            <span className="italic"> Seasonal AutoRegressive Integrated Moving Average with eXogenous factors</span>.
                            It is an advanced statistical model designed to forecast time-series data that exhibits both trend and seasonality,
                            while also accounting for external influencers like weather.
                        </p>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <Activity className="w-5 h-5 mr-2 text-emerald-400" />
                        Core Components
                    </h3>
                    <ul className="space-y-3 text-gray-300">
                        <li><strong className="text-white">AR (AutoRegressive):</strong> Uses past values to predict future ones.</li>
                        <li><strong className="text-white">I (Integrated):</strong> Makes the data stationary (removes trends).</li>
                        <li><strong className="text-white">MA (Moving Average):</strong> Uses past forecast errors to correct predictions.</li>
                        <li><strong className="text-white">S (Seasonal):</strong> Repeats the ARIMA process over seasonal cycles (e.g., 12 months).</li>
                    </ul>
                </div>

                <div className="glass-card p-6">
                    <h3 className="text-xl font-semibold mb-4 flex items-center">
                        <Layers className="w-5 h-5 mr-2 text-amber-400" />
                        The "X" Factor
                    </h3>
                    <p className="text-gray-300 mb-4">
                        The <strong className="text-white">X</strong> in SARIMAX stands for <strong className="text-white">Exogenous</strong> variables.
                    </p>
                    <div className="bg-slate-800/50 p-4 rounded-lg border border-slate-700">
                        <p className="text-sm">
                            In this project, <span className="text-amber-400 font-bold">Temperature</span> is the exogenous variable.
                            Since energy consumption is heavily dependent on heating and cooling needs, feeding temperature data into the model significantly improves accuracy compared to looking at history alone.
                        </p>
                    </div>
                </div>
            </div>

            <div className="glass-card p-8">
                <h3 className="text-xl font-semibold mb-6">How It Works</h3>
                <div className="relative">
                    <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-slate-700"></div>

                    <div className="relative pl-12 mb-8">
                        <div className="absolute left-0 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center font-bold text-white text-sm">1</div>
                        <h4 className="text-lg font-bold text-blue-400 mb-1">Data Ingestion</h4>
                        <p className="text-sm text-gray-400">Historical energy usage and temperature records are loaded and aggregated to monthly means.</p>
                    </div>

                    <div className="relative pl-12 mb-8">
                        <div className="absolute left-0 w-8 h-8 bg-purple-500 rounded-full flex items-center justify-center font-bold text-white text-sm">2</div>
                        <h4 className="text-lg font-bold text-purple-400 mb-1">Training</h4>
                        <p className="text-sm text-gray-400">The model learns the relationship between temperature and energy, as well as the recurring seasonal patterns.</p>
                    </div>

                    <div className="relative pl-12">
                        <div className="absolute left-0 w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center font-bold text-white text-sm">3</div>
                        <h4 className="text-lg font-bold text-emerald-400 mb-1">Forecasting</h4>
                        <p className="text-sm text-gray-400">We feed future estimated temperatures into the trained model to generate the forecast for the next 12 months.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ModelExplainer;
