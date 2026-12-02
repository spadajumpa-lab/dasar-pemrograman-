import React from 'react';
import { Direction, RobotCharacter, RobotMood, StarGoalIcon } from './RobotGraphics';

export interface GridCoord {
  x: number;
  y: number;
}

export interface MazeConfig {
  cols: number;
  rows: number;
  start: GridCoord;
  startDir: Direction;
  goal: GridCoord;
  obstacles: GridCoord[];
}

interface MazeSimulatorProps {
  config: MazeConfig;
  robotPos: GridCoord;
  robotDir: Direction;
  robotMood: RobotMood;
  goalCollected: boolean;
  visitedTrail?: GridCoord[];
  statusMessage?: string;
  compact?: boolean;
}

export const MazeSimulator: React.FC<MazeSimulatorProps> = ({
  config,
  robotPos,
  robotDir,
  robotMood,
  goalCollected,
  visitedTrail = [],
  statusMessage,
  compact = false,
}) => {
  const isObstacle = (x: number, y: number) =>
    config.obstacles.some((o) => o.x === x && o.y === y);

  const isTrail = (x: number, y: number) =>
    visitedTrail.some((t) => t.x === x && t.y === y);

  const cellSize = compact ? 'w-12 h-12 sm:w-14 sm:h-14' : 'w-14 h-14 sm:w-16 sm:h-16 md:w-20 md:h-20';

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="inline-grid gap-1.5 p-3 bg-slate-100 border border-slate-300 rounded-xl shadow-xs"
        style={{
          gridTemplateColumns: `repeat(${config.cols}, minmax(0, 1fr))`,
        }}
        role="grid"
        aria-label="Peta Labirin Robot"
      >
        {Array.from({ length: config.rows }).map((_, y) =>
          Array.from({ length: config.cols }).map((__, x) => {
            const hasRobot = robotPos.x === x && robotPos.y === y;
            const hasGoal = config.goal.x === x && config.goal.y === y;
            const obstacle = isObstacle(x, y);
            const trail = isTrail(x, y);
            const isStart = config.start.x === x && config.start.y === y;

            return (
              <div
                key={`${x}-${y}`}
                className={`${cellSize} relative rounded-lg flex items-center justify-center border transition-colors ${
                  obstacle
                    ? 'bg-slate-700 border-slate-800'
                    : hasGoal && goalCollected
                    ? 'bg-emerald-50 border-emerald-300'
                    : trail
                    ? 'bg-blue-50 border-blue-200'
                    : 'bg-white border-slate-200'
                }`}
              >
                {/* Coordinate watermark for spatial reference */}
                {!obstacle && !hasRobot && !hasGoal && (
                  <span className="text-[10px] font-mono text-slate-300 select-none">
                    {isStart ? 'MULAI' : ''}
                  </span>
                )}

                {/* Obstacle */}
                {obstacle && (
                  <div className="flex flex-col items-center justify-center text-slate-200">
                    <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
                      <path
                        d="M12 3L21 19H3L12 3Z"
                        fill="#F59E0B"
                        stroke="#0F172A"
                        strokeWidth="2"
                        strokeLinejoin="round"
                      />
                      <path d="M12 9V13" stroke="#0F172A" strokeWidth="2.2" strokeLinecap="round" />
                      <circle cx="12" cy="16" r="1.2" fill="#0F172A" />
                    </svg>
                    <span className="text-[9px] font-bold tracking-tight text-amber-200">HALANGAN</span>
                  </div>
                )}

                {/* Trail dot */}
                {trail && !hasRobot && !hasGoal && !obstacle && (
                  <span className="w-2.5 h-2.5 rounded-full bg-blue-400" />
                )}

                {/* Goal Star */}
                {hasGoal && !hasRobot && (
                  <StarGoalIcon size={compact ? 32 : 40} collected={goalCollected} />
                )}

                {/* Robot */}
                {hasRobot && (
                  <div className="relative z-10 flex items-center justify-center transition-transform duration-200">
                    <RobotCharacter
                      mood={robotMood}
                      direction={robotDir}
                      size={compact ? 44 : 58}
                    />
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* Direction Legend */}
      <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-slate-600">
        <span>Arah robot: <strong className="text-slate-900">
          {robotDir === 'RIGHT' ? 'Kanan →' : robotDir === 'LEFT' ? 'Kiri ←' : robotDir === 'UP' ? 'Atas ↑' : 'Bawah ↓'}
        </strong></span>
        {statusMessage && (
          <>
            <span aria-hidden="true">·</span>
            <span className="font-medium text-slate-800">{statusMessage}</span>
          </>
        )}
      </div>
    </div>
  );
};
