const parent = React.createElement("div", {id: "parent"} , [
    React.createElement("div", {id: "child"}, [
       React.createElement("h1", {}, "I'm H1 tag 1 from Child !!"),
       React.createElement("h2", {}, "I'm H2 tag 1 !! from Child !!")
    ]),
     React.createElement("div", {id: "child1"}, [
       React.createElement("h1", {}, "I'm H1 tag 1 from Child-1 !!"),
       React.createElement("h2", {}, "I'm H2 tag 1 !! from Child-1 !!")
    ])
]);

console.log(parent);
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);