import { _f8a4c6_ } from "./src/_f8a4c6_.js";


// const Geth = _f8a4c6_("ethereum/client-go", ["--dev", "--http", "--http.addr", "0.0.0.0", "--http.api", "eth,debug"]);
const Anvil = _f8a4c6_("ghcr.io/foundry-rs/foundry:v1.5.1", "anvil -b 1 --host 0.0.0.0");
const node = await Anvil.make()
console.log(await node.blockNumber());