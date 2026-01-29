// script2.js
if (!window.ScriptOne) {
  throw new Error("ScriptOne must be loaded before Script2");
}

window.ScriptTwo = {
  getCombinedMessage() {
    return window.ScriptOne.getMessage() + " + Script 2";
  },
};

console.log("Script 2 loaded");
