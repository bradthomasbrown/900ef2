import { _900ef2_ } from "./src/900ef2.js";


// const Geth = _f8a4c6_("ethereum/client-go", ["--dev", "--http", "--http.addr", "0.0.0.0", "--http.api", "eth,debug"]);
const Anvil = _900ef2_("ghcr.io/foundry-rs/foundry:v1.5.1", "anvil -b 1 --host 0.0.0.0");
const node = await Anvil.make()
console.log(await node.blockNumber());