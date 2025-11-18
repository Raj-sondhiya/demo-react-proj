import React from "react";

export default function Csttestbutton({ label = "Click Me",type,...props }) {
    return (
        <button
            style={{
                padding: "8px 16px",
                background: "#2563eb",
                color: "white",
                border: "none",
                borderRadius: "6px",
                cursor: "pointer"
            }}
            
        >
            {label}
        </button>
    );
}
