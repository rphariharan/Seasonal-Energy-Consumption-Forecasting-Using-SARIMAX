import { useEffect, useRef } from 'react';
import clsx from 'clsx';

const StatCard = ({
    icon: Icon,
    label,
    value,
    trend,
    trendValue,
    color = 'blue',
    variant = 'default',
    animated = true,
    className
}) => {
    const valueRef = useRef(null);

    useEffect(() => {
        if (!animated || !valueRef.current) return;

        // Simple count-up animation
        const finalValue = parseFloat(value) || 0;
        const duration = 1000;
        const steps = 60;
        const increment = finalValue / steps;
        let current = 0;
        let step = 0;

        const timer = setInterval(() => {
            step++;
            current = Math.min(current + increment, finalValue);

            if (valueRef.current) {
                // Preserve decimal places if original value had them
                const decimals = value.toString().includes('.') ?
                    (value.toString().split('.')[1] || '').length : 0;
                valueRef.current.textContent = current.toFixed(decimals);
            }

            if (step >= steps) {
                clearInterval(timer);
                if (valueRef.current) {
                    valueRef.current.textContent = value;
                }
            }
        }, duration / steps);

        return () => clearInterval(timer);
    }, [value, animated]);

    const colorClasses = {
        blue: {
            border: 'border-l-blue-500',
            iconBg: 'bg-blue-100',
            iconColor: 'text-blue-600',
            trendBg: 'bg-blue-50',
            trendText: 'text-blue-700'
        },
        green: {
            border: 'border-l-emerald-500',
            iconBg: 'bg-emerald-100',
            iconColor: 'text-emerald-600',
            trendBg: 'bg-emerald-50',
            trendText: 'text-emerald-700'
        },
        purple: {
            border: 'border-l-purple-500',
            iconBg: 'bg-purple-100',
            iconColor: 'text-purple-600',
            trendBg: 'bg-purple-50',
            trendText: 'text-purple-700'
        },
        amber: {
            border: 'border-l-amber-500',
            iconBg: 'bg-amber-100',
            iconColor: 'text-amber-600',
            trendBg: 'bg-amber-50',
            trendText: 'text-amber-700'
        },
        red: {
            border: 'border-l-red-500',
            iconBg: 'bg-red-100',
            iconColor: 'text-red-600',
            trendBg: 'bg-red-50',
            trendText: 'text-red-700'
        }
    };

    const colors = colorClasses[color] || colorClasses.blue;

    return (
        <div className={clsx(
            'glass-card p-6 flex flex-col justify-between border-l-4 hover-lift',
            colors.border,
            variant === 'gradient' && 'card-gradient',
            variant === 'elevated' && 'card-elevated',
            className
        )}>
            <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider mb-2">
                        {label}
                    </p>
                    <h3
                        ref={valueRef}
                        className="text-3xl md:text-4xl font-bold text-slate-900"
                    >
                        {value}
                    </h3>
                </div>
                {Icon && (
                    <div className={clsx(
                        'p-3 rounded-xl',
                        colors.iconBg
                    )}>
                        <Icon className={clsx('w-6 h-6', colors.iconColor)} />
                    </div>
                )}
            </div>

            {(trend || trendValue) && (
                <div className={clsx(
                    'flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold',
                    colors.trendBg,
                    colors.trendText
                )}>
                    {trend && <span>{trend}</span>}
                    {trendValue && <span>{trendValue}</span>}
                </div>
            )}
        </div>
    );
};

export default StatCard;
