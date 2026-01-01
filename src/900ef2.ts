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
async function _178fae_(_89_:()=>boolean, _4a_:number, _ae_:number, _0b_:number, _bb_:number, _7e_:number, verbose:boolean=false):Promise<void> {
    let i = 0;
    let _dc_ = _ae_; 
    while (i < _4a_) {
        _dc_ = Math.max(_ae_, _dc_ * (1 + _027cdb_() * _bb_));
        if (_dc_ > _7e_) throw new Error("max delay exceeded");
        if (_89_()) { if (verbose) { console.log(`success, ${i}, ${Date.now()}`); } return; }
        if (verbose) { console.log(`failure, ${i}, ${Date.now()}`); }
        await new Promise(r => setTimeout(r, _dc_));
        _dc_ = _dc_ ** _0b_;
        i++;
    }
    throw new Error("max attempts exceeded")
}

const _3c_:Set<string> = new Set();

// "ethereum/client-go", "--dev --http --http.addr 0.0.0.0 --http.api eth,debug"
// "ghcr.io/foundry-rs/foundry:v1.5.1", "anvil -b 1 --host 0.0.0.0"
function _900ef2_(_80_:string, _c9_:null|string|string[]) {

    return class _33926d_ {

        static async make(
            _d0_:number,
            _5c_:{
                verbose?:boolean,
                i?:number,
                b?:number,
                e?:number,
                j?:number,
                t?:number
        }={}) {
            const id = await Podman.run([["detach"], ["publish", `${_d0_}:${_d0_}`]], _80_, _c9_);
            _3c_.add(id);
            let _bb_ = false;
            async function _78_(exit:string|number|Error) {
                if (_bb_ === true) return; else _bb_ = true;
                process.off("beforeExit", _78_);
                process.off("unhandledRejection", _78_);
                process.off("uncaughtException", _78_);
                process.off("SIGINT", _78_);
                await Promise.all([..._3c_].map(id => Podman.remove([["force"], ["time", 0]], id)));
                if (exit == "SIGINT") process.exit();
                if (exit instanceof Error) throw exit;
            }
            process.on("beforeExit", _78_);
            process.on("unhandledRejection", _78_);
            process.on("uncaughtException", _78_);
            process.on("SIGINT", _78_);
            const node = new Node(`localhost:${_d0_}`);
            let _cb_:Error|null|true = null;
            const _fb_ = () => node.blockNumber().then(() => _cb_ = true).catch(e =>_cb_ = e);
            let _45_ = _fb_();
            const f = () => {
                if (_cb_ == true) return true;
                if (_cb_ instanceof Error) _45_ = _fb_();
                return false;
            }
            _5c_.i ??= 12;
            _5c_.b ??= 50;
            _5c_.e ??= 1.06;
            _5c_.j ??= 0.05;
            _5c_.t ??= Infinity;
            const error = await _178fae_(f, _5c_.i, _5c_.b, _5c_.e, _5c_.j, _5c_.t, _5c_.verbose).catch(e => e as Error);
            if (error) {
                error.cause = _cb_;
                throw error;
            }
            return node;
        }

    }

}

export { _900ef2_ };