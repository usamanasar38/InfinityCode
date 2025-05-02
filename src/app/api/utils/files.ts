import fs from "fs";
import path from "path";

export const PROJECT_DIRECTORY = process.env.FLUENT_TARGET_DIR as string;

const ignoreFolders = ["node_modules", "dist", "target"];

export type TreeViewElement = {
  id: string;
  name: string;
  path: string;
  isFolder: boolean;
  isSelectable?: boolean;
  children: TreeViewElement[];
};

export function createFilesTree(dir: string): Array<TreeViewElement> {
  const items: Array<TreeViewElement> = [];
  // read the contents of the directory
  const files = fs.readdirSync(dir);

  // search through the files
  for (const file of files) {
    // build the full path of the file
    const filePath = path.join(dir, file);

    // get the file stats
    const fileStat = fs.statSync(filePath);
    const relativePath = filePath.split(PROJECT_DIRECTORY)[1].slice(1);

    // if the file is a directory, recursively search the directory
    if (fileStat.isDirectory()) {
      if (ignoreFolders.includes(file)) {
        continue;
      }
      items.push({
        id: relativePath,
        name: file,
        isFolder: true,
        isSelectable: true,
        path: relativePath,
        children: createFilesTree(filePath),
      });
    } else {
      // if the file is a match, print it
      items.push({
        id: relativePath,
        name: file,
        isFolder: false,
        path: relativePath,
        isSelectable: true,
        children: [],
      });
    }
  }
  return items;
}

export function createFluentFilesPaths(dir = PROJECT_DIRECTORY): Array<string> {
  let items: Array<string> = [];
  // read the contents of the directory
  const files = fs.readdirSync(dir);

  // search through the files
  for (const file of files) {
    // build the full path of the file
    const filePath = path.join(dir, file);

    // get the file stats
    const fileStat = fs.statSync(filePath);
    const relativePath = filePath.split(PROJECT_DIRECTORY)[1].slice(1);

    // if the file is a directory, recursively search the directory
    if (fileStat.isDirectory()) {
      if (ignoreFolders.includes(file)) {
        continue;
      }
      items = items.concat(createFluentFilesPaths(filePath));
    } else {
      // if the file is a match, print it
      items.push(relativePath);
    }
  }
  return items;
}

export function getFileContent(filePath: string): string {
  return fs.readFileSync(path.join(PROJECT_DIRECTORY, filePath), {
    encoding: "utf8",
  });
}

export function writeFileContent(filePath: string, content: string): void {
  let finalPath = filePath;
  if (
    filePath.endsWith(".now.ts") &&
    !filePath.startsWith(path.join("src", "fluent"))
  ) {
    finalPath = path.join("src", "fluent", filePath);
  }

  return fs.writeFileSync(path.join(PROJECT_DIRECTORY, finalPath), content, {
    encoding: "utf8",
  });
}
