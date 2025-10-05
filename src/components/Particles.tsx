import { useEffect, useState, useCallback, useMemo } from 'react';

export function Particles() {
  const [mousePos, setMousePos] = useState({ x: window.innerWidth / 2, y: window.innerHeight / 2 });
  const [gridDimensions, setGridDimensions] = useState({ cols: 0, rows: 0 });

  // MCP-relevant content arrays
  const mcpContent = useMemo(() => ({
    apis: ['Bloomberg', 'Platts', 'Datagenics', 'Stripe', 'Salesforce', 'SAP', 'HubSpot', 'Refinitiv', 'FactSet', 'S&P'],
    databases: ['PostgreSQL', 'MongoDB', 'Snowflake', 'BigQuery', 'MySQL', 'Redis', 'Cassandra', 'DynamoDB', 'Oracle', 'Supabase'],
    protocols: ['MCP', 'REST', 'GraphQL', 'gRPC', 'WebSocket', 'SOAP', 'MQTT', 'AMQP', 'Kafka', 'RabbitMQ'],
    enterprise: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'GitLab', 'Datadog', 'Splunk'],
  }), []);

  // Grid dimensions calculation
  useEffect(() => {
    const cellSize = 80; // 2x larger (40 * 2)
    const cols = Math.floor(window.innerWidth / cellSize);
    const rows = Math.floor(window.innerHeight / cellSize);
    setGridDimensions({ cols, rows });

    const calculateGrid = () => {
      const cols = Math.floor(window.innerWidth / cellSize);
      const rows = Math.floor(window.innerHeight / cellSize);
      setGridDimensions({ cols, rows });
    };

    window.addEventListener('resize', calculateGrid);
    return () => window.removeEventListener('resize', calculateGrid);
  }, []);

  // Throttled mouse and touch move handler
  const handlePointerMove = useCallback((x: number, y: number) => {
    setMousePos({ x, y });
  }, []);

  useEffect(() => {
    let timeoutId: NodeJS.Timeout | null = null;

    const throttledMove = (x: number, y: number) => {
      if (timeoutId) return;
      timeoutId = setTimeout(() => {
        handlePointerMove(x, y);
        timeoutId = null;
      }, 16); // ~60fps
    };

    const handleMouseMove = (e: MouseEvent) => {
      throttledMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        throttledMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        throttledMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });
    window.addEventListener('touchstart', handleTouchStart);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      window.removeEventListener('touchstart', handleTouchStart);
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, [handlePointerMove]);

  // Generate only active grid cells near mouse
  const gridCells = useMemo(() => {
    const cells = [];
    const cellSize = 80; // 2x larger (40 * 2)
    const activationRadius = 160; // Also increase activation radius

    // Calculate which cells could possibly be active
    const minCol = Math.max(0, Math.floor((mousePos.x - activationRadius) / cellSize));
    const maxCol = Math.min(gridDimensions.cols - 1, Math.ceil((mousePos.x + activationRadius) / cellSize));
    const minRow = Math.max(0, Math.floor((mousePos.y - activationRadius) / cellSize));
    const maxRow = Math.min(gridDimensions.rows - 1, Math.ceil((mousePos.y + activationRadius) / cellSize));

    // Only check cells in the active region
    for (let row = minRow; row <= maxRow; row++) {
      for (let col = minCol; col <= maxCol; col++) {
        const x = col * cellSize + cellSize / 2;
        const y = row * cellSize + cellSize / 2;

        // Calculate distance from mouse
        const distance = Math.sqrt(
          Math.pow(mousePos.x - x, 2) + Math.pow(mousePos.y - y, 2)
        );

        if (distance >= activationRadius) continue; // Skip inactive cells

        const intensity = Math.max(0, 1 - distance / activationRadius);

        // Select random content if active
        let content = '';
        if (intensity > 0.3) {
          const contentTypes = Object.keys(mcpContent);
          const randomType = contentTypes[Math.floor(Math.random() * contentTypes.length)] as keyof typeof mcpContent;
          const randomContent = mcpContent[randomType];
          content = randomContent[Math.floor(Math.random() * randomContent.length)];
        }

        cells.push({
          id: `${row}-${col}`,
          x,
          y,
          intensity,
          content,
        });
      }
    }
    return cells;
  }, [gridDimensions, mousePos, mcpContent]);

  return (
    <div
      className="fixed inset-0 pointer-events-none"
      style={{
        zIndex: 5,
        background: 'linear-gradient(45deg, rgba(0,20,40,0.1) 0%, rgba(0,10,30,0.1) 100%)',
        backgroundImage: `linear-gradient(rgba(0,150,200,0.1) 1px, transparent 1px),
           linear-gradient(90deg, rgba(0,150,200,0.1) 1px, transparent 1px)`,
        backgroundSize: '80px 80px'
      }}
    >
      {gridCells.map((cell) => (
        <div
          key={cell.id}
          style={{
            position: 'absolute',
            left: cell.x - 40,
            top: cell.y - 40,
            width: '80px',
            height: '80px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '12px',
            fontFamily: '"JetBrains Mono", monospace',
            fontWeight: 'bold',
            color: '#00d4ff',
            backgroundColor: `rgba(0, 212, 255, ${cell.intensity * 0.4})`,
            border: `2px solid rgba(0, 212, 255, ${cell.intensity * 0.7})`,
            borderRadius: '2px',
            boxShadow: `0 0 ${20 * cell.intensity}px rgba(0, 212, 255, ${cell.intensity * 0.6})`,
            textShadow: `0 0 ${8 * cell.intensity}px rgba(0, 212, 255, ${cell.intensity})`,
            willChange: 'box-shadow, background-color'
          }}
        >
          {cell.content}
        </div>
      ))}

      {/* Blueprint-style corner annotations */}
      <div
        className="absolute bottom-5 right-5 text-[10px] font-mono text-accent/40 text-right leading-tight"
      >
        INTERACTIVE BLUEPRINT v2.0<br/>
        MCP INTEGRATION LAYER<br/>
        ENTERPRISE DATA BRIDGE
      </div>

      <div
        className="absolute top-5 left-5 text-[10px] font-mono text-accent/40 leading-tight"
      >
        STATUS: ACTIVE<br/>
        PROTOCOL: MCP<br/>
        CONNECTIONS: LIVE
      </div>
    </div>
  );
}
