import React from "react";
import "src/Loading.css";

const Loading = ({
    enable = false,
    size = 24,
    color = "#3b82f6"
}) => {
    if (!enable) return null;

    return (
        <div
            className="loading-spinner"
            role="status"
            aria-label="Loading"
            style={{
                width: size,
                height: size,
                borderColor: `${color}30`,
                borderTopColor: color
            }}
        />
    );
};

export default Loading;