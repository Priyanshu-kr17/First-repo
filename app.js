// react.render only renders the last object(last command) present in it, previous elements in html or js will be cleared..

const element = React.createElement('h1',{},"Stuggle to win");
const element2 = React.createElement('h2',{},"Hardwork is only option");

// if you want to render both element then first keep them inside a div
const div= React.createElement('div',{},[element,element2]);

//

const Reactroot = ReactDOM.createRoot(document.getElementById('root'));
Reactroot.render(div);