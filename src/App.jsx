import { useCallback, useEffect, useRef, useState } from "react";
import "./index.css";
import StartField from "./components/StartField";
import useScaleUI from "./hooks/useScaleUI";

function App() {
  const { appRef, wrapperRef } = useScaleUI(462, 820);
  return (
    <div ref={wrapperRef} className="app-wrapper">
      <div ref={appRef} className="app bg-white py-3 h-full">
        <StartField />
      </div>
    </div>
  );
}

export default App;
