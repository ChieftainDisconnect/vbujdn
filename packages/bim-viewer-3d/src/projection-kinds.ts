// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** The two 3D projections, without the camera maths (no three.js), for the light entry. */
export const PROJECTIONS = ["perspective", "orthographic"] as const;
export type Projection = (typeof PROJECTIONS)[number];
