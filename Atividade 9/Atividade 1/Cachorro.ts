import Animal from "./Animal";

export default class Cachorro extends Animal {
  latir(): void {
    console.log("Au au!");
  }
}
