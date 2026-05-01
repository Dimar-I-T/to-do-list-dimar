import React from "react";
import { useState } from "react";
import '../App.css';

export default function CardTask({
    title = "",
    description = "",
    deadline = "",
    task_id = ""
}) {

    return (
        <div className="card-task">
            <div className="title">
                <h1>
                    {title}
                </h1>
            </div>

            <div className="description">
                <p>
                    {description}
                </p>
            </div>

            <div className="bawah">
                <div className="deadline">
                    <h3 style={{ color: "var(--text-2)" }}>
                        DEADLINE
                    </h3>

                    <h2 style={{ marginTop: "10px" }}>
                        {deadline}
                    </h2>
                </div>

                <button className="done">
                    <h3>
                        Done
                    </h3>
                </button>
            </div>
        </div>
    )
}