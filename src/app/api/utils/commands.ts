import { exec } from "child_process";
import { promisify } from "util";
import { PROJECT_DIRECTORY } from "./files";

const execAsync = promisify(exec);

const authAlias = process.env.AUTH_ALIAS;

export const buildCode = async () => {
  try {
    const { stdout, stderr } = await execAsync(`npx now-sdk build`, {
      cwd: PROJECT_DIRECTORY,
      encoding: "utf-8",
    });

    return {
        output: stdout,
        errOutput: stderr,
        success: true,
      };
  } catch (e) {
    return {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        output: (e as any).stdout as string,
        success: false,
      };
  }
};

export const buildAndDeployCode = async () => {
  try {
    const { stdout, stderr } = await execAsync(
      `npx now-sdk build && npx now-sdk deploy --auth ${authAlias}`,
      {
        cwd: PROJECT_DIRECTORY,
        encoding: "utf-8",
      }
    );

    return {
        output: stdout,
        errOutput: stderr,
        success: true,
      };
  } catch (e) {
    return {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      output: (e as any).stdout as string,
      success: false,
    };
  }
};
