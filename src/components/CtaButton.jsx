import React from "react";

export const CtaButton = ({ className = ""}) => {
  const handleCTA = () => {
    const mraid = window.mraid || {};
    if (mraid.open && typeof mraid.open === "function") {
      mraid.open();
    } else {
      window.open();
    }
  };

  return (
    <>
      <div className={`flex justify-center items-center ${className}`}>
        <button
        type="button"
        className={`animate-pulsing relative flex items-center justify-center rounded-lg bg-[#3182F6] px-10 py-2 font-semibold text-white mt-5`}
        onClick={handleCTA}
      >
        <span className={`relative text-xl font-normal`}>Download</span>
      </button>
      </div>
    </>
  );
};