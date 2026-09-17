"use client";

import dynamic from "next/dynamic";

const ToothCanvas = dynamic(() => import("./ToothCanvas"), {
  ssr: false,
  loading: () => (
    <div
      style={{ width: "100%", height: "450px" }}
      className="flex items-center justify-center"
    >
      <div className="w-28 h-28 rounded-full bg-primary/10 animate-pulse" />
    </div>
  ),
});

const ToothModel = () => <ToothCanvas />;

export default ToothModel;
