export async function uploadMarkdown(title: string, markdown: string) {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const formData = new FormData();
    formData.append("file", blob, `${title}.md`);

    // Change to link of server
    return fetch("/api/upload", {
        method: "POST",
        body: formData,
    });
}

export function downloadMarkdown(title: string, markdown: string) {
    const blob = new Blob([markdown], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}.md`;
    a.click();
    URL.revokeObjectURL(url);
}
