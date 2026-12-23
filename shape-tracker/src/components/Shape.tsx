type ShapeParts = {
    sides: number;
    size: number;
    completedSides: number;
    color: string;
}

const getPoints = (sides: number, radius: number, size: number, shiftY: number): string[] => {
    return Array.from({ length: sides }, (_, i) => {
        const angle: number = (2 * Math.PI * (i - 0.5)) / sides - Math.PI / 2;
        const x: number = (size / 2) + radius * Math.cos(angle);
        const y: number = (size / 2) + shiftY + radius * Math.sin(angle);
        return `${x},${y}`;
    });
}

export default function Shape({ sides, size, completedSides, color = 'gold' }: ShapeParts) {
    const outerRadius: number = size / 2;
    const innerRadius: number = outerRadius - 20;
    // odd-sided shapes look off-center, so nudge them to center their height
    // const shiftY: number = sides % 2 === 1
    //     ? -(outerRadius * (1 - Math.cos(Math.PI / sides))) / 2
    //     : 0;
    const shiftY: number = 0;

    const outer: string[] = getPoints(sides, outerRadius, size, shiftY);
    const inner: string[] = getPoints(sides, innerRadius, size, shiftY);

    return (
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} style={{ margin: '0 auto' }} data-sides={sides}>
            {outer.map((point: string, i: number) => {
                const next: number = (i + 1) % sides;

                return (
                    <polygon
                        key={i}
                        points={`${point} ${outer[next]} ${inner[next]} ${inner[i]}`}
                        fill={i <= (completedSides - 1) ? color : "gray"}
                        stroke="white"
                        strokeWidth="2"
                    />
                );
            })}
        </svg>
    )
}