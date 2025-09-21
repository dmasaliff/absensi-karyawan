"use client";

import { useRef, useEffect } from 'react';

interface DepartmentHours {
    department: string;
    hours: number;
}

// --- Komponen Grafik Bar Chart ---
export default function BarChart({ data }: { data: DepartmentHours[] }) {
    const chartRef = useRef<HTMLCanvasElement>(null);
    
    useEffect(() => {
        if (!chartRef.current) return;

        const canvas = chartRef.current;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;
        
        const width = canvas.width;
        const height = canvas.height;

        ctx.clearRect(0, 0, width, height);

        const maxHours = Math.max(...data.map(d => d.hours));
        const barWidth = 40;
        const barGap = 30;
        const totalWidth = data.length * (barWidth + barGap);
        const startX = (width - totalWidth) / 2;

        data.forEach((item, index) => {
            const barHeight = (item.hours / maxHours) * (height - 50);
            const x = startX + index * (barWidth + barGap);
            const y = height - barHeight - 20;

            ctx.fillStyle = "#3B82F6";
            ctx.beginPath();
            ctx.roundRect(x, y, barWidth, barHeight, [5, 5, 0, 0]);
            ctx.fill();

            ctx.fillStyle = "#1E293B";
            ctx.font = "12px sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(`${item.hours}h`, x + barWidth / 2, y - 5);
            
            ctx.fillStyle = "#475569";
            ctx.fillText(item.department, x + barWidth / 2, height - 5);
        });
    }, [data]);

    return <canvas ref={chartRef} width="400" height="250" className="w-full h-auto"></canvas>;
}