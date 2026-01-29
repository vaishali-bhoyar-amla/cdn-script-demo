// main2.js
if (!window.ScriptOne || !window.ScriptTwo) {
  throw new Error("ScriptOne & ScriptTwo are required");
}

const output = document.getElementById("output");

if (output) {
  output.innerText = window.ScriptTwo.getCombinedMessage();
} else {
  console.error("Output element not found");
}
