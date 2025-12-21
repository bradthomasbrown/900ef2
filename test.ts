import { Anvil } from "./dist/anvil.js";

const node = await Anvil.make();
console.log(await node.blockNumber());