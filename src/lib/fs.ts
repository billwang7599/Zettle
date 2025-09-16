import { open, mkdir, readDir, BaseDirectory } from "@tauri-apps/plugin-fs";

export async function createFile(filepath: string): Promise<void> {
    try {
        // Extract the directory path from the file path
        const parts = filepath.split("/");
        const directories = parts.slice(0, -1); // All parts except the last (file name)

        // Recursively create directories
        if (directories.length > 0) {
            const dirPath = directories.join("/");
            await mkdir(dirPath, {
                baseDir: BaseDirectory.AppData,
                recursive: true,
            });
            console.log(`Created directories: ${dirPath}`);
        }

        // Create the file
        await open(filepath, {
            baseDir: BaseDirectory.AppData,
            write: true,
            create: true,
        });
        console.log(`Created file: ${filepath}`);
    } catch (error) {
        console.error(`Error creating file: ${error}`);
    }
}

export async function listFilePaths(path?: string): Promise<string[]> {
    try {
        const entries = await readDir(path || "", {
            baseDir: BaseDirectory.AppData,
        });
        const filePaths = [];

        for (const entry of entries) {
            filePaths.push(entry.name);
        }
        return filePaths;
    } catch (error) {
        console.error(`Error listing files: ${error}`);
        return [];
    }
}
