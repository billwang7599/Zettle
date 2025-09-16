import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import { createFile, listFilePaths } from "./lib/fs";
import "./App.css";

const App: React.FC = () => {
    const [files, setFiles] = useState<string[]>([]);
    // Function to create a new note
    const createNewNote = async () => {
        try {
            await createFile("test/meowoow/test/foo/bar.txt");
            const files = await listFilePaths();
            setFiles([...files]);
            console.log("Note saved to file system");
        } catch (error) {
            console.error("Failed to save note:", error);
        }
    };

    return (
        <div style={{ padding: "20px" }}>
            <h1>My Notes</h1>
            <button onClick={createNewNote} style={{ marginBottom: "20px" }}>
                Create New Note
            </button>
            {files.map((file, index) => (
                <div key={index}>{file}</div>
            ))}
        </div>
    );
};

export default App;
