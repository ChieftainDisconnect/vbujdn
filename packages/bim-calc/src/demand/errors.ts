// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
/** A profile that can't be evaluated, or an input it refuses, in plain words. */
export class DemandProfileError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DemandProfileError";
  }
}
