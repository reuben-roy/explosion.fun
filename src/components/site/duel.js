function pose(
  [hip, y, lean] = [48, 63, 4],
  [rear, front, liftRear = 0, liftFront = 0] = [30, 66],
  [hand, h, angle] = [74, 51, -34],
) {
  const shoulder = hip + lean;
  const neck = y - 18 + Math.round((lean * lean) / 40);
  const knee = Math.round((hip + rear) / 2) + 5;
  const back = 87 - liftRear;
  const toe = 87 - liftFront;
  const elbow = Math.round((shoulder + hand) / 2);
  const reach = Math.max(0, lean - 4);
  const bend = Math.max(0, 28 - Math.hypot(hand - shoulder, h - neck));
  return {
    body: [
      `M${rear - 3} ${back}h4L${knee} ${y + 10}L${hip} ${y}L${front} ${y + 8}V${toe}h5`,
      `M${hip} ${y}L${shoulder} ${neck}`,
      `M${shoulder - 19 - reach} ${neck + 1 + reach * 2}L${shoulder - 12 - reach} ${neck + 10}L${shoulder} ${neck}`,
      `L${elbow} ${Math.round((neck + h) / 2 + bend)}L${hand} ${h}`,
    ].join(''),
    head: `${shoulder + Math.round(lean / 3)} ${neck - 10}`,
    grip: [hand, h],
    angle,
  };
}

const guard = pose();
const gather = pose([45, 67, 1], [30, 66], [64, 54, -52]);
const step = pose([54, 62, 5], [30, 73, 0, 5], [79, 48, -38]);
const ready = pose([58, 64, 4], [40, 76], [80, 51, -46]);
const windup = pose([54, 68, 1], [40, 76], [73, 51, -69]);
const thrust = pose([74, 69, 10], [40, 93], [112, 44, 5]);
const parry = pose([43, 65, -3], [23, 66], [64, 62, -25]);
const recoil = pose([65, 66, 5], [40, 89, 0, 4], [92, 54, -58]);
const retreat = pose([45, 62, -1], [26, 66, 4], [68, 43, -44]);
const plant = pose([56, 65, 4], [35, 76, 4], [80, 52, -42]);
const recover = pose([51, 63, 3], [30, 71, 0, 4], [70, 48, -48]);
const lowGuard = pose([46, 65, 0], [27, 66, 4], [69, 46, 36]);
const riposte = pose([73, 70, 10], [40, 94], [111, 56, 0]);
const block = pose([42, 66, -3], [25, 66], [64, 40, 27]);
const reset = pose([48, 65, 3], [30, 66], [71, 57, -24]);
const clash = pose([61, 66, 6], [36, 81], [92, 55, -40]);
const press = pose([60, 69, 7], [36, 81], [93, 59, -39]);
const spring = pose([52, 56, 0], [33, 70, 8, 10], [74, 51, -62]);

function beat(at = 0, left = guard, right = guard, spark = [0, 0]) {
  return { at, left, right, spark };
}

export const duel = [
  beat(0),
  beat(6, gather, reset),
  beat(9, step, guard),
  beat(12, plant, reset),
  beat(14, ready, guard),
  beat(18, windup, guard),
  beat(20, pose([64, 66, 7], [40, 88, 0, 7], [97, 43, -33]), retreat),
  beat(22, thrust, parry, [143, 47]),
  beat(25, thrust, parry),
  beat(28, recoil, retreat),
  beat(30, ready, gather),
  beat(32, plant, step),
  beat(35, recover, plant),
  beat(37, guard, ready),
  beat(40, retreat, pose([56, 68, 4], [40, 76], [77, 61, -14])),
  beat(42, pose([43, 64, -3], [25, 66], [62, 42, 9]), pose([66, 67, 7], [40, 88, 0, 6], [99, 58, -6])),
  beat(43, block, riposte, [95, 56]),
  beat(46, block, riposte),
  beat(49, lowGuard, pose([65, 67, 5], [40, 86, 0, 5], [89, 58, -11])),
  beat(53, reset, ready),
  beat(55, guard, plant),
  beat(58, guard, recover),
  beat(61, guard, guard),
  beat(65, gather, reset),
  beat(68, step, gather),
  beat(71, pose([55, 68, 2], [33, 76, 3], [74, 52, -66]), step),
  beat(74, clash, clash, [120, 32]),
  beat(77, clash, clash),
  beat(79, press, press),
  beat(82, spring, spring),
  beat(86, gather, reset),
  beat(91, guard, gather),
  beat(96),
  beat(100),
];
