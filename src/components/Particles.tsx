import { useEffect, useRef, useMemo, useCallback } from 'react';

export function Particles() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const mousePos = useRef({ x: -1000, y: -1000 });
  const animationFrameId = useRef<number>();

  // MCP-relevant content arrays
  const mcpContent = useMemo(() => ({
    apis: ['Bloomberg', 'Platts', 'Datagenics', 'Stripe', 'Salesforce', 'SAP', 'HubSpot', 'Refinitiv', 'FactSet', 'S&P'],
    databases: ['PostgreSQL', 'MongoDB', 'Snowflake', 'BigQuery', 'MySQL', 'Redis', 'Cassandra', 'DynamoDB', 'Oracle', 'Supabase'],
    protocols: ['MCP', 'REST', 'GraphQL', 'gRPC', 'WebSocket', 'SOAP', 'MQTT', 'AMQP', 'Kafka', 'RabbitMQ'],
    enterprise: ['AWS', 'Azure', 'GCP', 'Kubernetes', 'Docker', 'Terraform', 'Jenkins', 'GitLab', 'Datadog', 'Splunk'],
  }), []);

  const getRandomContent = useCallback(() => {
    const contentTypes = Object.keys(mcpContent);
    const randomType = contentTypes[Math.floor(Math.random() * contentTypes.length)] as keyof typeof mcpContent;
    const randomContent = mcpContent[randomType];
    return randomContent[Math.floor(Math.random() * randomContent.length)];
  }, [mcpContent]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    const cellSize = 40;
    const activationRadius = 120;
    let cols = 0;
    let rows = 0;

    // Cell content cache to avoid constant regeneration
    const contentCache = new Map<string, { content: string; timestamp: number }>();

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.scale(dpr, dpr);
      
      cols = Math.floor(window.innerWidth / cellSize);
      rows = Math.floor(window.innerHeight / cellSize);
    };

    resize();
    window.addEventListener('resize', resize);

    // Throttled pointer handler
    let moveTimeout: NodeJS.Timeout;
    const handlePointerMove = (x: number, y: number) => {
      if (moveTimeout) return;
      moveTimeout = setTimeout(() => {
        mousePos.current = { x, y };
        clearTimeout(moveTimeout);
      }, 16);
    };

    const handleMouseMove = (e: MouseEvent) => {
      handlePointerMove(e.clientX, e.clientY);
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('touchmove', handleTouchMove, { passive: true });

    // Animation loop
    const render = () => {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      
      const now = Date.now();
      
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const x = col * cellSize + cellSize / 2;
          const y = row * cellSize + cellSize / 2;
          
          const distance = Math.sqrt(
            Math.pow(mousePos.current.x - x, 2) + 
            Math.pow(mousePos.current.y - y, 2)
          );
          
          const isActive = distance < activationRadius;
          
          if (!isActive) continue;
          
          const intensity = Math.max(0, 1 - distance / activationRadius);
          
          // Draw cell background
          if (intensity > 0.1) {
            ctx.fillStyle = `rgba(0, 212, 255, ${intensity * 0.08})`;
            ctx.fillRect(x - 20, y - 20, 40, 40);
          }
          
          // Draw border
          if (intensity > 0.2) {
            ctx.strokeStyle = `rgba(0, 212, 255, ${intensity * 0.3})`;
            ctx.lineWidth = 1;
            ctx.strokeRect(x - 20, y - 20, 40, 40);
          }
          
          // Draw glow for high intensity cells
          if (intensity > 0.5) {
            ctx.shadowColor = `rgba(0, 212, 255, ${intensity * 0.3})`;
            ctx.shadowBlur = 10;
          } else {
            ctx.shadowBlur = 0;
          }
          
          // Draw content text
          if (intensity > 0.3) {
            const cellKey = `${row}-${col}`;
            let cached = contentCache.get(cellKey);
            
            // Refresh content every 2 seconds when active
            if (!cached || now - cached.timestamp > 2000) {
              cached = {
                content: getRandomContent(),
                timestamp: now
              };
              contentCache.set(cellKey, cached);
            }
            
            ctx.font = 'bold 9px "JetBrains Mono", monospace';
            ctx.fillStyle = `rgba(0, 212, 255, ${intensity})`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            if (intensity > 0.5) {
              ctx.shadowColor = 'rgba(0, 212, 255, 0.8)';
              ctx.shadowBlur = 5;
            }
            
            ctx.fillText(cached.content, x, y);
            ctx.shadowBlur = 0;
          }
        }
      }
      
      // Clean up old cache entries
      if (contentCache.size > 200) {
        const entries = Array.from(contentCache.entries());
        entries.slice(0, 100).forEach(([key]) => contentCache.delete(key));
      }
      
      animationFrameId.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('touchmove', handleTouchMove);
      if (animationFrameId.current) {
        cancelAnimationFrame(animationFrameId.current);
      }
    };
  }, [getRandomContent]);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      {/* Background gradient and grid */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-secondary/20" />
      <div 
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(rgba(0, 212, 255, 0.1) 1px, transparent 1px),
                           linear-gradient(90deg, rgba(0, 212, 255, 0.1) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }}
      />
      
      {/* Canvas for interactive particles */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0"
        style={{ mixBlendMode: 'screen' }}
      />
      
      {/* Corner annotations */}
      <div className="absolute bottom-5 right-5 text-[10px] font-mono text-accent/40 text-right leading-tight">
        INTERACTIVE BLUEPRINT v2.0<br/>
        MCP INTEGRATION LAYER<br/>
        ENTERPRISE DATA BRIDGE
      </div>
      
      <div className="absolute top-5 left-5 text-[10px] font-mono text-accent/40 leading-tight">
        STATUS: ACTIVE<br/>
        PROTOCOL: MCP<br/>
        CONNECTIONS: LIVE
      </div>
    </div>
  );
}
