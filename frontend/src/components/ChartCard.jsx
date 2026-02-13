import clsx from 'clsx';
import { FiDownload, FiMaximize2 } from 'react-icons/fi';

const ChartCard = ({
    title,
    subtitle,
    icon: Icon,
    children,
    onExport,
    onFullscreen,
    className,
    headerClassName,
    bodyClassName,
    height = '400px'
}) => {
    return (
        <div className={clsx('glass-card p-6', className)}>
            {/* Header */}
            {(title || Icon || onExport || onFullscreen) && (
                <div className={clsx(
                    'flex justify-between items-start mb-6',
                    headerClassName
                )}>
                    <div className="flex items-center gap-3">
                        {Icon && (
                            <div className="p-2 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg">
                                <Icon className="w-5 h-5 text-white" />
                            </div>
                        )}
                        <div>
                            {title && (
                                <h3 className="text-lg font-semibold text-slate-800">
                                    {title}
                                </h3>
                            )}
                            {subtitle && (
                                <p className="text-sm text-slate-500 mt-0.5">
                                    {subtitle}
                                </p>
                            )}
                        </div>
                    </div>

                    {/* Actions */}
                    {(onExport || onFullscreen) && (
                        <div className="flex items-center gap-2">
                            {onExport && (
                                <button
                                    onClick={onExport}
                                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                                    title="Export data"
                                >
                                    <FiDownload className="w-4 h-4 text-slate-600" />
                                </button>
                            )}
                            {onFullscreen && (
                                <button
                                    onClick={onFullscreen}
                                    className="p-2 hover:bg-slate-100 rounded-lg transition-colors"
                                    title="Fullscreen"
                                >
                                    <FiMaximize2 className="w-4 h-4 text-slate-600" />
                                </button>
                            )}
                        </div>
                    )}
                </div>
            )}

            {/* Chart Body */}
            <div
                className={clsx('w-full', bodyClassName)}
                style={{ height }}
            >
                {children}
            </div>
        </div>
    );
};

export default ChartCard;
