// main.js
if (!window.ScriptOne || !window.ScriptTwo) {
  throw new Error("ScriptOne & ScriptTwo are required");
}

console.log("Final Output:", window.ScriptTwo.getCombinedMessage());
