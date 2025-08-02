import React, { useState } from "react";

const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "=", "+"
];

function Calculator() {
    const [input, setInput] = useState("");

    const handleClick = (value) => {
        if (value === "=") {
            try {
                
                setInput(eval(input).toString());
            } catch {
                setInput("Error");
            }
        } else if (value === "C") {
            setInput("");
        } else {
            if (input === "Error") setInput(value);
            else setInput(input + value);
        }
    };

    return (
        <div style={{
            width: 240,
            margin: "40px auto",
            padding: 20,
            border: "1px solid #ccc",
            borderRadius: 8,
            background: "#f9f9f9"
        }}>
            <div style={{
                height: 40,
                marginBottom: 10,
                padding: 8,
                background: "#fff",
                border: "1px solid #ddd",
                borderRadius: 4,
                fontSize: 20,
                textAlign: "right",
                overflowX: "auto"
            }}>
                {input || "0"}
            </div>
            <div style={{
                display: "grid",
                gridTemplateColumns: "repeat(4, 1fr)",
                gap: 8
            }}>
                {buttons.map((btn) => (
                    <button
                        key={btn}
                        style={{
                            padding: "16px 0",
                            fontSize: 18,
                            borderRadius: 4,
                            border: "1px solid #bbb",
                            background: "#eee",
                            cursor: "pointer"
                        }}
                        onClick={() => handleClick(btn)}
                    >
                        {btn}
                    </button>
                ))}
                <button
                    style={{
                        gridColumn: "span 4",
                        padding: "12px 0",
                        fontSize: 16,
                        borderRadius: 4,
                        border: "1px solid #f66",
                        background: "#fdd",
                        color: "#a00",
                        cursor: "pointer"
                    }}
                    onClick={() => handleClick("C")}
                >
                    X
                </button>
            </div>
        </div>
    );
}

export default Calculator;