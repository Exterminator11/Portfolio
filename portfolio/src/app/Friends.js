// A row is one pixel tall. # is ink, o is paper and . is transparent.
const cat = [
  ".............#.....#",
  "............#o#...#o#",
  ".##.........#oo###oo#",
  "#oo#........#ooooooo#",
  "#o#........#oo#ooo#oo#",
  "#o#..######ooo#ooo#oo#",
  ".#o##ooooooooooo#oooo#",
  "..#ooooooooooooooooo#",
  "...#oooooooooooo###.",
  "...#oooo#ooooooo#...",
];
const disk = [
  "..###########...",
  "..##oooooo#oo#..",
  "..##oooo#o#ooo#.",
  "..##oooo#o#ooo#.",
  "..###########o#.",
  "..#ooooooooooo#.",
  ".##oo#ooooo#oo##",
  "#o#oo#ooooo#oo#o#",
  "#o#ooooo#ooooo#o#",
  ".##ooooooooooo##",
  "..#############.",
];
const butterfly = [
  ".###.......###.",
  "#ooo#.#.#.#ooo#",
  "#o#oo#.#.#oo#o#",
  "#ooooo###ooooo#",
  ".##ooo###ooo##.",
  "...###o#o###...",
  "..#ooo###ooo#..",
  "..#o##.#.##o#..",
  "...##.....##...",
];

function bitmap(rows, color) {
  return rows
    .map((row, y) =>
      Array.from(row, (cell, x) =>
        cell === color ? "M" + x + " " + y + "h1v1h-1z" : "",
      ).join(""),
    )
    .join("");
}

function Sprite({ name, body, steps = ["", ""] }) {
  return (
    <div className={name}>
      <svg viewBox="0 0 22 14" shapeRendering="crispEdges">
        <path fill="var(--paper)" d={bitmap(body, "o")} />
        <path d={bitmap(body, "#")} />
        {steps.map((d, i) => (
          <path key={i} className={"step" + i} d={d} />
        ))}
      </svg>
    </div>
  );
}

export default function Friends({ paused }) {
  return (
    <div aria-hidden="true" className={paused ? "friends paused" : "friends"}>
      <Sprite
        name="cat"
        body={cat}
        steps={[
          "M4 10h3v2h1v1H4zM13 10h3v2h1v1h-4z",
          "M5 10h4v2h1v1H7v-1H5zM11 10h3v3h-4v-1h1z",
        ]}
      />
      <Sprite
        name="disk"
        body={disk}
        steps={[
          "M5 11h2v2H3v-1h2zM10 11h2v2h2v1h-4z",
          "M5 11h2v3H3v-1h2zM10 11h2v1h2v1h-4z",
        ]}
      />
      <Sprite name="butterfly" body={butterfly} />
    </div>
  );
}
