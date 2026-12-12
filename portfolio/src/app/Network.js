import { memo } from "react";

// Relative coordinates keep the outer layers visible beside open windows.
const layers = [3, 5, 7, 6, 7, 5, 3].map((count, column) =>
  Array.from({ length: count }, (_, row) => ({
    x: [4, 14, 30, 48, 66, 82, 96][column],
    y: 50 + (row - (count - 1) / 2) * 13,
  })),
);
const paths = [
  [0, 1, 2, 1, 3, 2, 0],
  [1, 3, 5, 4, 4, 1, 1],
  [2, 2, 3, 2, 1, 1, 2],
  [1, 0, 0, 1, 0, 1, 1],
  [2, 4, 6, 5, 6, 4, 2],
  [0, 2, 2, 3, 5, 3, 0],
];

export default memo(function Network({ paused }) {
  return (
    <svg className={"network" + (paused ? " paused" : "")} aria-hidden="true">
      <g
        stroke="currentColor"
        strokeOpacity=".67"
        strokeWidth="1.75"
        fill="none"
      >
        {layers
          .slice(1)
          .map((layer, i) =>
            layer.map((b, j) =>
              layers[i].map(
                (a, k) =>
                  Math.abs(a.y - b.y) <= 33 && (
                    <line
                      key={i + "-" + j + "-" + k}
                      x1={a.x + "%"}
                      y1={a.y + "%"}
                      x2={b.x + "%"}
                      y2={b.y + "%"}
                    />
                  ),
              ),
            ),
          )}
      </g>
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {paths.map((rows, i) => (
          <polyline
            key={i}
            points={rows
              .map((row, col) => {
                const p = layers[col][row];
                return p.x + "," + p.y;
              })
              .join(" ")}
            fill="none"
            stroke="var(--paper)"
            strokeWidth=".55"
            strokeLinecap="round"
            pathLength="100"
            strokeDasharray="3 100"
            style={{ animationDelay: -i * 1.3 + "s" }}
          />
        ))}
      </svg>
      {layers.flat().map(({ x, y }) => (
        <g key={x + "-" + y}>
          <circle
            cx={x + "%"}
            cy={y + "%"}
            r="8"
            strokeWidth="2"
            stroke="currentColor"
            fill="var(--paper)"
          />
          <circle cx={x + "%"} cy={y + "%"} r="4" fill="currentColor" />
        </g>
      ))}
    </svg>
  );
});
