import React, { useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import MindElixir from "mind-elixir";
import "mind-elixir/style";

const App = () => {
  const me = useRef();
  useEffect(() => {
    const instance = new MindElixir({
      el: "#map",
      direction: MindElixir.LEFT,
      draggable: true, // default true
      contextMenu: true, // default true
      toolBar: true, // default true
      nodeMenu: true, // default true
      keypress: true, // default true
    });
    instance.init(MindElixir.new("new topic"));
    me.current = instance;
  });
  return <div id="map" style={{ height: "500px", width: "100%" }} />;
};

const container = document.getElementById("container");
const root = createRoot(container); // createRoot(container!) if you use TypeScript
root.render(<App />);
