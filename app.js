/**
 * <div id = "parent">
 *       <div id = "child">
 *           <h2></h2>
 *           <h1></h1>
 *       </div>
 * <div id = "child2">
 *           <h2></h2>
 *           <h1></h1>
 *       </div>
 * </div>
 *  reactElement(object) ==> HTML(Browser Understands)
 */ 

 
 const parent = React.createElement("div",{id:"parent"},
                           [React.createElement("div",{id:"child"},
                           [React.createElement("h2",{},"helo h2 tag"),
                            React.createElement("h1",{},"hello I am H1 tag from react js")])

                           ,React.createElement("div",{id:"child2"},
                           [React.createElement("h1",{},"hello chid 2 from h1"),
                           React.createElement("h2",{},"hello from child 2 tag h2")])
                        ])
 
 
 
 
 
//  const heading = React.createElement("h1",{id:"heading"},"hello from react js")
    console.log(parent);
    const root = ReactDOM.createRoot(document.getElementById("root"));
    root.render(parent);
