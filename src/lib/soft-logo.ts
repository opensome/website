import { BALLOONS, SEAM_WIDTH, type LetterKey } from "./logo-data";

/**
 * The logo as four balloons that can be poked.
 *
 * Each outline is a ring of points that springs back to its shape, pulls its neighbours along, and
 * is held open by the pressure inside, so a dent in one side bulges the others. The seams have no
 * physics of their own: they move with the outline around them.
 */

const LETTERS: LetterKey[] = ["S", "O", "M", "E"];

/** The side of the disc each balloon is on, in the order of the letters. */
export const SIDES = [
  [-1, -1],
  [1, -1],
  [-1, 1],
  [1, 1],
] as const;

const STEP = 1 / 120;
const MAX_STEPS = 5;

const MOVE = { stiffness: 150, damping: 17 };
const SHAPE = { stiffness: 240, damping: 9, neighbours: 2400, drag: 26, pressure: 420 };
const POKE = { reach: 0.34, force: 5200 };

type Body = {
  letter: LetterKey;
  /** The middle of the balloon on the unit disc. */
  middle: [number, number];
  rest: Float32Array;
  restArea: number;
  seams: { rest: Float32Array; weights: Float32Array; closed: boolean }[];
  points: Float32Array;
  speeds: Float32Array;
  at: [number, number, number, number];
  speed: [number, number, number, number];
  goal: [number, number, number, number];
  pressed: boolean;
};

/** Where a balloon should be: its middle and size in pixels, and its turn in radians. */
export type Pose = { x: number; y: number; size: number; turn: number };

/** A box with round corners that balloons can't enter. */
export type Obstacle = { x: number; y: number; width: number; height: number; radius: number };

export class SoftLogo {
  readonly bodies: Body[] = LETTERS.map(makeBody);
  obstacle: Obstacle | null = null;
  private pointer: { x: number; y: number } | null = null;
  private left = 0;
  private energy = 1;

  /** Where the balloons are when the logo is whole, `radius` pixels large. */
  static whole(letter: LetterKey, x: number, y: number, radius: number): Pose {
    const [mx, my] = middleOf(letter);
    return { x: x + mx * radius, y: y + my * radius, size: radius, turn: 0 };
  }

  aim(index: number, pose: Pose) {
    const body = this.bodies[index];
    body.goal[0] = pose.x;
    body.goal[1] = pose.y;
    body.goal[2] = pose.size * (body.pressed ? 0.86 : 1);
    body.goal[3] = pose.turn;
    this.energy = 1;
  }

  /** Puts a balloon in place at once, `share` of its size. */
  place(index: number, share: number) {
    const body = this.bodies[index];
    body.at = [body.goal[0], body.goal[1], body.goal[2] * share, body.goal[3]];
    body.speed = [0, 0, 0, 0];
    body.speeds.fill(0);
    for (let i = 0; i < body.rest.length; i += 2) {
      body.points[i] = body.at[0] + body.rest[i] * body.at[2];
      body.points[i + 1] = body.at[1] + body.rest[i + 1] * body.at[2];
    }
    this.energy = 1;
  }

  point(at: { x: number; y: number } | null) {
    this.pointer = at;
    this.energy = 1;
  }

  /** Presses the balloon at a point. Says whether there is one. */
  press(x: number, y: number) {
    const body = this.bodies.find((candidate) => contains(candidate.points, x, y));
    if (body) body.pressed = true;
    return body !== undefined;
  }

  release() {
    for (const body of this.bodies) {
      if (!body.pressed) continue;
      body.pressed = false;
      body.speed[2] += body.goal[2] * 3.2;
      this.energy = 1;
    }
  }

  over(x: number, y: number) {
    return this.bodies.some((body) => contains(body.points, x, y));
  }

  /** Advances by `seconds`. Says whether anything still moves. */
  update(seconds: number) {
    this.left = Math.min(this.left + seconds, STEP * MAX_STEPS);
    while (this.left >= STEP) {
      this.energy = 0;
      for (const body of this.bodies) this.step(body);
      this.left -= STEP;
    }
    return this.energy > 0.02;
  }

  private step(body: Body) {
    const { at, speed, goal, rest, points, speeds } = body;
    for (let k = 0; k < 4; k++) {
      const pull = (goal[k] - at[k]) * MOVE.stiffness - speed[k] * MOVE.damping;
      speed[k] += pull * STEP;
      at[k] += speed[k] * STEP;
    }
    const size = Math.max(at[2], 0.001);
    const cos = Math.cos(at[3]) * size;
    const sin = Math.sin(at[3]) * size;
    const count = rest.length;

    let area = 0;
    for (let i = 0; i < count; i += 2) {
      const next = (i + 2) % count;
      area += points[i] * points[next + 1] - points[next] * points[i + 1];
    }
    const squeeze = 1 - area / 2 / (body.restArea * size * size);
    const pressure = Math.max(-0.4, Math.min(0.4, squeeze)) * SHAPE.pressure * size;
    const reach = POKE.reach * size;

    // How far each point is from where it belongs, kept from before this step moves any.
    const offsets = new Float32Array(count);
    for (let i = 0; i < count; i += 2) {
      offsets[i] = points[i] - (at[0] + rest[i] * cos - rest[i + 1] * sin);
      offsets[i + 1] = points[i + 1] - (at[1] + rest[i] * sin + rest[i + 1] * cos);
    }

    for (let i = 0; i < count; i += 2) {
      const before = (i + count - 2) % count;
      const after = (i + 2) % count;
      const pull = SHAPE.neighbours;
      let fx = -offsets[i] * SHAPE.stiffness + ((offsets[before] + offsets[after]) / 2 - offsets[i]) * pull;
      let fy =
        -offsets[i + 1] * SHAPE.stiffness +
        ((offsets[before + 1] + offsets[after + 1]) / 2 - offsets[i + 1]) * pull;

      const tx = points[after] - points[before];
      const ty = points[after + 1] - points[before + 1];
      const length = Math.hypot(tx, ty) || 1;
      // Neighbours drag on each other, or short ripples would never die down.
      fx += ((speeds[before] + speeds[after]) / 2 - speeds[i]) * SHAPE.drag;
      fy += ((speeds[before + 1] + speeds[after + 1]) / 2 - speeds[i + 1]) * SHAPE.drag;
      fx += (ty / length) * pressure;
      fy -= (tx / length) * pressure;

      if (this.pointer) {
        const dx = points[i] - this.pointer.x;
        const dy = points[i + 1] - this.pointer.y;
        const distance = Math.hypot(dx, dy);
        if (distance < reach && distance > 0.001) {
          const force = ((1 - distance / reach) * POKE.force * size) / 100;
          fx += (dx / distance) * force;
          fy += (dy / distance) * force;
        }
      }

      speeds[i] += (fx - speeds[i] * SHAPE.damping) * STEP;
      speeds[i + 1] += (fy - speeds[i + 1] * SHAPE.damping) * STEP;
      points[i] += speeds[i] * STEP;
      points[i + 1] += speeds[i + 1] * STEP;
      if (this.obstacle) push(body, i, this.obstacle);
      this.energy = Math.max(this.energy, Math.abs(speeds[i]) / 100, Math.abs(speeds[i + 1]) / 100);
    }
    this.energy = Math.max(this.energy, Math.abs(speed[0]) / 100, Math.abs(speed[1]) / 100);
  }

  draw(context: CanvasRenderingContext2D, colour: string) {
    for (const body of this.bodies) {
      if (body.at[2] < 1) continue;
      const outline = smooth(body.points, true);
      context.fillStyle = colour;
      context.fill(outline);
      context.save();
      context.clip(outline);
      context.globalCompositeOperation = "destination-out";
      context.lineWidth = SEAM_WIDTH * body.at[2];
      context.lineCap = "round";
      context.lineJoin = "round";
      for (const seam of body.seams) context.stroke(smooth(seamPoints(body, seam), seam.closed));
      context.restore();
    }
  }
}

function middleOf(letter: LetterKey): [number, number] {
  const { outline } = BALLOONS[letter];
  const sum = outline.reduce(([x, y], point) => [x + point[0], y + point[1]], [0, 0]);
  return [sum[0] / outline.length, sum[1] / outline.length];
}

function makeBody(letter: LetterKey): Body {
  const { outline, seams } = BALLOONS[letter];
  const middle = middleOf(letter);
  // The pressure pushes to the right of the way the points run, so all have to run the same way.
  const signed = areaOf(outline);
  const ring = signed < 0 ? [...outline].reverse() : outline;
  const rest = new Float32Array(ring.flatMap(([x, y]) => [x - middle[0], y - middle[1]]));
  return {
    letter,
    middle,
    rest,
    restArea: Math.abs(signed),
    seams: seams.map(({ points, closed }) => {
      const weights = new Float32Array(points.length * ring.length);
      points.forEach(([x, y], p) => {
        let total = 0;
        ring.forEach(([ox, oy], o) => {
          const weight = 1 / ((x - ox) ** 2 + (y - oy) ** 2 + 0.01) ** 1.5;
          weights[p * ring.length + o] = weight;
          total += weight;
        });
        for (let o = 0; o < ring.length; o++) weights[p * ring.length + o] /= total;
      });
      return {
        rest: new Float32Array(points.flatMap(([x, y]) => [x - middle[0], y - middle[1]])),
        weights,
        closed,
      };
    }),
    points: new Float32Array(rest.length),
    speeds: new Float32Array(rest.length),
    at: [0, 0, 0, 0],
    speed: [0, 0, 0, 0],
    goal: [0, 0, 0, 0],
    pressed: false,
  };
}

function areaOf(outline: [number, number][]) {
  return (
    outline.reduce((sum, [x, y], i) => {
      const [nx, ny] = outline[(i + 1) % outline.length];
      return sum + x * ny - nx * y;
    }, 0) / 2
  );
}

function seamPoints(body: Body, seam: Body["seams"][number]) {
  const { at, rest, points } = body;
  const cos = Math.cos(at[3]) * at[2];
  const sin = Math.sin(at[3]) * at[2];
  const count = rest.length / 2;
  const out = new Float32Array(seam.rest.length);
  for (let p = 0; p < seam.rest.length / 2; p++) {
    let dx = 0;
    let dy = 0;
    for (let o = 0; o < count; o++) {
      const weight = seam.weights[p * count + o];
      dx += weight * (points[o * 2] - (at[0] + rest[o * 2] * cos - rest[o * 2 + 1] * sin));
      dy += weight * (points[o * 2 + 1] - (at[1] + rest[o * 2] * sin + rest[o * 2 + 1] * cos));
    }
    out[p * 2] = at[0] + seam.rest[p * 2] * cos - seam.rest[p * 2 + 1] * sin + dx;
    out[p * 2 + 1] = at[1] + seam.rest[p * 2] * sin + seam.rest[p * 2 + 1] * cos + dy;
  }
  return out;
}

/** A line through the middles between points, which has no corners. */
function smooth(points: Float32Array, closed: boolean) {
  const path = new Path2D();
  const count = points.length;
  if (closed) {
    path.moveTo((points[count - 2] + points[0]) / 2, (points[count - 1] + points[1]) / 2);
    for (let i = 0; i < count; i += 2) {
      const next = (i + 2) % count;
      path.quadraticCurveTo(
        points[i],
        points[i + 1],
        (points[i] + points[next]) / 2,
        (points[i + 1] + points[next + 1]) / 2,
      );
    }
    path.closePath();
    return path;
  }
  path.moveTo(points[0], points[1]);
  for (let i = 2; i < count - 2; i += 2) {
    path.quadraticCurveTo(
      points[i],
      points[i + 1],
      (points[i] + points[i + 2]) / 2,
      (points[i + 1] + points[i + 3]) / 2,
    );
  }
  path.lineTo(points[count - 2], points[count - 1]);
  return path;
}

function contains(points: Float32Array, x: number, y: number) {
  let inside = false;
  for (let i = 0, j = points.length - 2; i < points.length; j = i, i += 2) {
    const crosses = points[i + 1] > y !== points[j + 1] > y;
    if (crosses && x < ((points[j] - points[i]) * (y - points[i + 1])) / (points[j + 1] - points[i + 1]) + points[i]) {
      inside = !inside;
    }
  }
  return inside;
}

/**
 * Moves a point that is in the obstacle to its edge, and stops it there. It leaves by one of the two
 * sides its balloon is on, or a balloon the obstacle grows into would be torn in two.
 */
function push({ points, speeds, middle }: Body, i: number, box: Obstacle) {
  const halfWidth = box.width / 2;
  const halfHeight = box.height / 2;
  if (halfWidth < 1 || halfHeight < 1) return;
  const sideX = Math.sign(middle[0]);
  const sideY = Math.sign(middle[1]);
  const radius = Math.min(box.radius, halfWidth, halfHeight);
  const x = points[i] - (box.x + halfWidth);
  const y = points[i + 1] - (box.y + halfHeight);
  if (Math.abs(x) >= halfWidth || Math.abs(y) >= halfHeight) return;
  const cornerX = x * sideX - (halfWidth - radius);
  const cornerY = y * sideY - (halfHeight - radius);
  let nx = 0;
  let ny = 0;
  let depth: number;
  if (cornerX > 0 && cornerY > 0) {
    const distance = Math.hypot(cornerX, cornerY);
    if (distance >= radius) return;
    nx = (sideX * cornerX) / distance;
    ny = (sideY * cornerY) / distance;
    depth = radius - distance;
  } else if (cornerX > cornerY) {
    nx = sideX;
    depth = halfWidth - x * sideX;
  } else {
    ny = sideY;
    depth = halfHeight - y * sideY;
  }
  points[i] += nx * depth;
  points[i + 1] += ny * depth;
  const into = speeds[i] * nx + speeds[i + 1] * ny;
  if (into < 0) {
    speeds[i] -= nx * into;
    speeds[i + 1] -= ny * into;
  }
}
