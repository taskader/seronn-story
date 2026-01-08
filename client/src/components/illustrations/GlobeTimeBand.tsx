import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

export const GlobeTimeBand = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = canvas.width = canvas.clientWidth * 2; // Retina scale
        let height = canvas.height = canvas.clientHeight * 2;

        // Globe parameters
        const GLOBE_RADIUS = width * 0.22;
        const DOT_RADIUS = 2; // Scaled down for density
        const DOT_COUNT = 600;
        const ROTATION_SPEED = 0.002;

        let rotation = 0;

        // Generate points on a sphere (Fibonacci sphere algorithm for even distribution)
        const points: { x: number, y: number, z: number }[] = [];
        const phi = Math.PI * (3 - Math.sqrt(5)); // Golden angle

        for (let i = 0; i < DOT_COUNT; i++) {
            const y = 1 - (i / (DOT_COUNT - 1)) * 2; // y goes from 1 to -1
            const radius = Math.sqrt(1 - y * y); // radius at y

            const theta = phi * i; // golden angle increment

            const x = Math.cos(theta) * radius;
            const z = Math.sin(theta) * radius;

            points.push({ x, y, z });
        }

        const render = () => {
            if (!ctx) return;
            ctx.clearRect(0, 0, width, height);

            // Center of canvas
            const cx = width / 2;
            const cy = height / 2;

            rotation += ROTATION_SPEED;

            // Draw Time Band Ring (Behind)
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(34, 211, 238, 0.1)';
            ctx.lineWidth = 2;
            ctx.arc(cx, cy, GLOBE_RADIUS * 1.4, 0, Math.PI * 2);
            ctx.stroke();

            // Draw Rotating Ticks on Ring
            const tickCount = 24;
            const tickRotation = -rotation * 0.5; // Counter rotate
            for (let i = 0; i < tickCount; i++) {
                const angle = (i / tickCount) * Math.PI * 2 + tickRotation;
                const tx = cx + Math.cos(angle) * GLOBE_RADIUS * 1.4;
                const ty = cy + Math.sin(angle) * GLOBE_RADIUS * 1.4;

                // Active tick highlighting approx current time (visual flare)
                const isActive = i % 6 === 0;

                ctx.beginPath();
                ctx.fillStyle = isActive ? 'rgba(34, 211, 238, 0.8)' : 'rgba(34, 211, 238, 0.3)';
                ctx.arc(tx, ty, isActive ? 4 : 2, 0, Math.PI * 2);
                ctx.fill();
            }

            // Render Globe Dots
            points.forEach(point => {
                // Rotate around Y axis
                const rotatedX = point.x * Math.cos(rotation) - point.z * Math.sin(rotation);
                const rotatedZ = point.x * Math.sin(rotation) + point.z * Math.cos(rotation);

                // Project 3D to 2D
                // Simple orthographic projection
                const scale = GLOBE_RADIUS;
                const px = cx + rotatedX * scale;
                const py = cy + point.y * scale;

                // Visual culling (backface visibility)
                // We show back dots strictly dimmer to give volume, rather than hiding them
                const isFront = rotatedZ > 0;
                const alpha = isFront ? 0.8 : 0.1;
                const size = isFront ? 3 : 1.5;

                ctx.beginPath();
                ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
                ctx.arc(px, py, size, 0, Math.PI * 2);
                ctx.fill();

                // Add connections between close front points for "network" feel (optional, maybe too heavy)
            });

            requestAnimationFrame(render);
        };

        const animationId = requestAnimationFrame(render);

        return () => cancelAnimationFrame(animationId);
    }, []);

    return (
        <div className="w-full h-full flex flex-col justify-center items-center gap-6 p-4 md:p-8 relative">
            <h3 className="text-white/40 uppercase tracking-widest text-xs font-bold mb-4 z-10">GLOBAL REACH</h3>

            <div className="w-full max-w-lg aspect-square relative flex items-center justify-center">
                <canvas
                    ref={canvasRef}
                    className="w-full h-full opacity-90"
                    style={{ maxWidth: '500px', maxHeight: '500px' }}
                />

                {/* Center Glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-cyan-500/20 blur-[60px] rounded-full pointer-events-none" />
            </div>

            <div className="absolute bottom-8 flex gap-8 items-center justify-center">
                <Stat label="Time Zones" value="24" />
                <Stat label="Latency" value="<50ms" />
                <Stat label="Reach" value="Global" />
            </div>
        </div>
    );
};

const Stat = ({ label, value }: { label: string, value: string }) => (
    <div className="flex flex-col items-center">
        <span className="text-xl font-display font-bold text-white">{value}</span>
        <span className="text-[10px] text-cyan-400 uppercase tracking-wider">{label}</span>
    </div>
);

export default GlobeTimeBand;
