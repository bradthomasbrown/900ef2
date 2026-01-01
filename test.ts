import { _900ef2_ } from "@bradthomasbrown/900ef2";

const anvilPort = 8546;
const gethPort = 8547;

const Anvil = _900ef2_("ghcr.io/foundry-rs/foundry:v1.5.1", `anvil -b 1 -p ${anvilPort} --host 0.0.0.0`);
const Geth = _900ef2_("ethereum/client-go", ["--dev", "--http", "--http.addr", "0.0.0.0", "--http.port", `${gethPort}`, "--http.api", "eth,debug"]);

const [anvilNode, gethNode] = await Promise.all([Anvil.make(anvilPort), Geth.make(gethPort)]);

const [anvilChainId, gethChainId] = await Promise.all([anvilNode, gethNode].map(node => node.chainId()));

const anvilUrl = anvilNode.client.url;
const gethUrl = gethNode.client.url;

console.log({ anvilUrl, anvilChainId, gethUrl, gethChainId });
/*
{
  anvilUrl: "localhost:8546",
  anvilChainId: 31337n,
  gethUrl: "localhost:8547",
  gethChainId: 1337n,
}
*/