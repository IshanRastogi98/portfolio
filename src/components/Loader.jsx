import { LoaderCircle } from "lucide-react";
import React from "react";

const Loader = ({ loadingText = "Loading...", className = "" }) => {
  return (
    <div
      className={`flex items-center justify-center space-x-2 bg-transparent ${className}`}
    >
      <div className="flex items-center justify-center space-x-2">
        <LoaderCircle className="animate-spin" />
        <span className="sr-only">{loadingText}</span>
      </div>
      <p>{loadingText}</p>
    </div>
  );
};

export default Loader;
