/**
 * DICE ARENA - SECURE CORE v3.0
 */

const _ARENA_KEY = Symbol('DiceArenaSecretKey');

const DiceArenaVault = (function() {
  const privateData = {
    key: "DA-2026-PRO-99",
    version: "1.0.5",
    legalTexts: Object.freeze({
      disclaimer: "Dice Arena is for entertainment only. Virtual coins have no real-world value.",
      fairPlay: "RNG algorithms ensure 100% unbiased dice results. Corruption-proof logic active.",
      copyright: "© 2026 Dice Arena Studio Production.",
      policy: "100% Free Virtual Items. No real money gambling."
    })
  };

  return {
    getData: (sym: symbol) => (sym === _ARENA_KEY ? privateData : "Access Denied")
  };
})();

const vaultData: any = DiceArenaVault.getData(_ARENA_KEY);
export const LEGAL_CONTENT = vaultData.legalTexts;
export const VERSION = vaultData.version;
export { _ARENA_KEY };

// গ্লোবাল অবজেক্ট হিসেবে লক করা
if (typeof window !== 'undefined') {
  Object.defineProperty(window, 'ARENA_VAULT', {
    value: vaultData,
    writable: false,
    configurable: false
  });
}
