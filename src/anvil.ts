import { Podman } from "@bradthomasbrown/podman";
import { Node } from "@bradthomasbrown/ejra";

/**
 Partial Box-Muller transform to get a normally distributed random number.
 */
function _027cdb_() {
    const theta = 2 * Math.PI * Math.random();
    const R = Math.sqrt(-2 * Math.log(Math.random()));
    const v = R * Math.cos(theta);
    return v;
}

/**
 @param {()=>boolean} _89_ - A nullary boolean function that when called expresses success or failure of some operation.
 @param {number} _4a_ - The number of times to try some operation before throwing an error due to failure.
 @param {number} _ae_ - The base delay between operation attempts.
 @param {number} _0b_ - The exponent used to calculate the next delay.
 @param {number} _bb_ - The scale with which to apply jitter in calculating the next delay.
 @param {number} _7e_ - The threshold of potential next delay triggering an error thrown due to failure.
 */
async function _178fae_(_89_:()=>boolean, _4a_:number, _ae_:number, _0b_:number, _bb_:number, _7e_:number):Promise<void> {
    let i = 0;
    let _dc_ = _ae_; 
    while (i < _4a_) {
        _dc_ = Math.max(_ae_, _dc_ * (1 + _027cdb_() * _bb_));
        if (_dc_ > _7e_) throw new Error("max delay exceeded");
        console.log(_dc_);
        if (_89_()) { console.log(`success, ${i}, ${Date.now()}`); return; }
        console.log(`failure, ${i}, ${Date.now()}`);
        await new Promise(r => setTimeout(r, _dc_));
        _dc_ = _dc_ ** _0b_;
        i++;
    }
    throw new Error("max attempts exceeded")
}

class Anvil {

    static async make() {
        const id = await Podman.run([["detach"], ["publish", "8545:8545"]], "ghcr.io/foundry-rs/foundry:v1.5.1", "anvil -b 1 --host 0.0.0.0");
        let _d0_ = false;
        async function _78_(e:Event) {
            if (_d0_) return; else _d0_ = true;
            if (e instanceof Error) console.error(e);
            Podman.remove([["force"], ["time", 0]], id);
        }
        process.on("beforeExit", _78_);
        process.on("unhandledRejection", _78_);
        process.on("uncaughtException", _78_);
        const node = new Node("localhost:8545");
        let _cb_:Error|null|true = null;
        const _fb_ = () => node.blockNumber().then(() => _cb_ = true).catch(e =>_cb_ = e);
        let _45_ = _fb_();
        const f = () => {
            if (_cb_ == true) return true;
            if (_cb_ instanceof Error) _45_ = _fb_();
            return false;
        }
        const m = 12;
        const b = 50;
        const e = 1.06;
        const j = 0.05;
        const q = Infinity;
        const error = await _178fae_(f, m, b, e, j, q).catch(e => e as Error);
        if (error) {
            error.cause = _cb_;
            throw error;
        }
        return node;
    }

}

export { Anvil };