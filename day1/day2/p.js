

const c=React.createElement("h1",{style:{background:"red"}},"hello bhai kese ho");
const d=React.createElement("h1",{},"or ky achl rha h");

const div=React.createElement("div",{},[c,d]);

const ren=ReactDOM.createRoot(document.getElementById('mat'));
ren.render(div);