/**
 * Pen strokes for the "hello, i'm" lettering, in writing order, in the lettering's own
 * 1656 x 510 coordinate space. Each stroke is a list of points along the centre of the
 * letters; they are smoothed into curves and drawn as a thick mask over the filled
 * lettering, so the words appear to be written by a pen (as on the iPhone "hello" screen).
 */
export const HELLO_VIEWBOX = '0 0 1656 510'

export const HELLO_STROKES: { points: [number, number][]; weight: number }[] = [
  // h, e, l, l, o: one continuous line
  {
    weight: 1,
    points: [
      [22, 366], [66, 338], [105, 309], [146, 278], [178, 252], [220, 210], [251, 152], [272, 84], [264, 36], [246, 20],
      [225, 34], [210, 69], [189, 137], [168, 205], [147, 278], [134, 346], [129, 413], [130, 479],
      [134, 426], [146, 358], [166, 306], [190, 274], [218, 257], [248, 257], [280, 272], [299, 309], [296, 361],
      [284, 404], [287, 436], [310, 456], [342, 460], [376, 444], [419, 403], [458, 364], [480, 319], [472, 278],
      [446, 258], [410, 266], [388, 298], [384, 346], [395, 393], [424, 429], [461, 446], [508, 440], [549, 403],
      [586, 330], [617, 252], [642, 163], [654, 95], [648, 48], [627, 32], [603, 53], [582, 110], [567, 215],
      [569, 319], [585, 403], [616, 449], [659, 461], [701, 440], [737, 403], [769, 330], [795, 241], [815, 152],
      [821, 79], [806, 43], [780, 46], [752, 108], [732, 215], [734, 319], [757, 403], [789, 444], [821, 455],
      [851, 431], [857, 376], [874, 308], [914, 269], [956, 270], [981, 306], [984, 366], [967, 426], [927, 461],
      [886, 456], [864, 416], [867, 358], [899, 312], [946, 306], [996, 318], [1031, 299], [1063, 268],
    ],
  },
  // comma
  { weight: 0.12, points: [[1046, 426], [1049, 452], [1038, 476], [1024, 496]] },
  // i, flowing up into the m and over both humps
  {
    weight: 0.75,
    points: [
      [1202, 262], [1190, 306], [1181, 346], [1176, 403], [1186, 441], [1206, 456], [1246, 446], [1291, 408],
      [1328, 346], [1351, 296], [1364, 254], [1356, 306], [1346, 366], [1336, 455],
      [1348, 386], [1378, 321], [1416, 278], [1449, 268], [1468, 298], [1466, 356], [1458, 416], [1453, 450],
      [1461, 386], [1481, 324], [1511, 286], [1544, 266], [1569, 272], [1582, 306], [1573, 366], [1565, 426],
      [1576, 459], [1606, 464], [1630, 438], [1646, 411],
    ],
  },
  // the dot on the i
  { weight: 0.06, points: [[1209, 192], [1220, 196]] },
  // apostrophe
  { weight: 0.08, points: [[1294, 134], [1306, 166], [1300, 196], [1290, 219]] },
]

/** Catmull-Rom spline through the points, as an SVG path. */
export function strokePath(points: [number, number][]): string {
  if (points.length < 2) return ''
  const [first] = points
  let d = `M${first[0]} ${first[1]}`
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i]
    const p1 = points[i]
    const p2 = points[i + 1]
    const p3 = points[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${c1x.toFixed(1)} ${c1y.toFixed(1)} ${c2x.toFixed(1)} ${c2y.toFixed(1)} ${p2[0]} ${p2[1]}`
  }
  return d
}
