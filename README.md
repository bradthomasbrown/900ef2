# anvil
This is a simple, minimal implementation of some features or bindings of foundry's anvil EVM test nodes (via Bun JS, `podman`, and `foundry/anvil` container images) in TypeScript/JavaScript.

## Why?
There are some scattered libraries, but not with this sort of particular setup and the ones that exist are not simple and minimal.

## Installation
```sh
npm i @bradthomasbrown/anvil
```

## Usage
```js
import { Anvil } from "@bradthomasbrown/anvil";

const node = await Anvil.make();
console.log(await node.blockNumber());
```