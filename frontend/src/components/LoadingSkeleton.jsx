import clsx from 'clsx';

const LoadingSkeleton = ({ variant = 'card', count = 1, className }) => {
    const skeletons = Array.from({ length: count });

    if (variant === 'stat-card') {
        return (
            <>
                {skeletons.map((_, i) => (
                    <div key={i} className={clsx('glass-card p-6 animate-pulse', className)}>
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex-1">
                                <div className="h-3 w-24 bg-slate-200 rounded mb-3"></div>
                                <div className="h-8 w-20 bg-slate-300 rounded"></div>
                            </div>
                            <div className="w-12 h-12 bg-slate-200 rounded-xl"></div>
                        </div>
                        <div className="h-6 w-32 bg-slate-200 rounded-lg"></div>
                    </div>
                ))}
            </>
        );
    }

    if (variant === 'chart') {
        return (
            <>
                {skeletons.map((_, i) => (
                    <div key={i} className={clsx('glass-card p-6 animate-pulse', className)}>
                        <div className="flex justify-between items-center mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-slate-200 rounded-lg"></div>
                                <div className="h-5 w-32 bg-slate-200 rounded"></div>
                            </div>
                            <div className="flex gap-2">
                                <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                                <div className="w-8 h-8 bg-slate-200 rounded-lg"></div>
                            </div>
                        </div>
                        <div className="h-80 bg-slate-100 rounded-lg"></div>
                    </div>
                ))}
            </>
        );
    }

    if (variant === 'table') {
        return (
            <div className={clsx('glass-card p-6 animate-pulse', className)}>
                <div className="space-y-3">
                    {skeletons.map((_, i) => (
                        <div key={i} className="flex gap-4">
                            <div className="h-10 flex-1 bg-slate-200 rounded"></div>
                            <div className="h-10 flex-1 bg-slate-200 rounded"></div>
                            <div className="h-10 flex-1 bg-slate-200 rounded"></div>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // Default card skeleton
    return (
        <>
            {skeletons.map((_, i) => (
                <div key={i} className={clsx('glass-card p-6 animate-pulse', className)}>
                    <div className="h-6 w-48 bg-slate-200 rounded mb-4"></div>
                    <div className="space-y-3">
                        <div className="h-4 bg-slate-200 rounded w-full"></div>
                        <div className="h-4 bg-slate-200 rounded w-5/6"></div>
                        <div className="h-4 bg-slate-200 rounded w-4/6"></div>
                    </div>
                </div>
            ))}
        </>
    );
};

export default LoadingSkeleton;
