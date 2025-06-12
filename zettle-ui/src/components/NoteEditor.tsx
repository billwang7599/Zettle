import { useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github.css";
import { uploadMarkdown } from "@/services/markdownService";

export default function NoteEditor() {
    const [markdown, setMarkdown] = useState(
        "# Hello World\n\nThis is a note.",
    );
    const [editMode, setEditMode] = useState(true);
    const [title, setTitle] = useState("My Markdown Note");

    const handleUpload = () => {
        uploadMarkdown(title, markdown);
    };

    return (
        <div className="p-4 max-w-3xl mx-auto">
            <div className="flex justify-between mb-4">
                {editMode ? (
                    <input
                        type="text"
                        className="text-xl font-bold border-b border-gray-300 focus:outline-none focus:border-blue-500 px-1 w-1/2"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Note Title"
                    />
                ) : (
                    <h1 className="text-xl font-bold">{title}</h1>
                )}
                <button
                    onClick={() => setEditMode(!editMode)}
                    className="bg-blue-500 text-white px-3 py-1 rounded"
                >
                    {editMode ? "Preview" : "Edit"}
                </button>
            </div>

            {editMode ? (
                <textarea
                    className="w-full h-96 p-2 border rounded font-mono"
                    value={markdown}
                    onChange={(e) => setMarkdown(e.target.value)}
                />
            ) : (
                <div className="prose max-w-none">
                    <ReactMarkdown
                        remarkPlugins={[remarkGfm]}
                        rehypePlugins={[rehypeHighlight]}
                    >
                        {markdown}
                    </ReactMarkdown>
                </div>
            )}
            <button
                onClick={handleUpload}
                className="bg-green-500 text-white px-3 py-1 rounded"
            >
                Download
            </button>
        </div>
    );
}
