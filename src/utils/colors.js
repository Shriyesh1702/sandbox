export default function randomColors() {
  const colors = [
    "1",
    "2",
    "3",
    "4",
    "5",
    "6",
    "7",
    "8",
    "9",
    "0",
    "A",
    "B",
    "C",
    "D",
    "E",
    "F",
  ];
  let out = "#";
  for (let i = 0; i < 6; i++) {
    const num = Math.floor(Math.random() * colors.length);
    out += colors[num];
  }
  return out;
}
