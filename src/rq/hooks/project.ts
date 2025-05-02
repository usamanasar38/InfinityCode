import { TreeViewElement } from "@/app/components/editor/monaco/types";
import { DataServiceClient } from "@/lib/data-service-client";
import { queryOptions, useMutation, useQuery } from "@tanstack/react-query";
import { getQueryClient } from "../get-query-client";

export const PROJECT_KEYS = {
  GET_PROJECT_FILES: "get-project-files",
  GET_PROJECT_FILE_CONTENT: "get-project-file-content",
  SAVE_PROJECT_FILE: "save-project-file",
  BUILD_PROJECT: "build-project",
};

export const getProjectFilesOptions = queryOptions({
  queryKey: [PROJECT_KEYS.GET_PROJECT_FILES],
  queryFn: async () => {
    const res = await DataServiceClient.get<TreeViewElement[]>(
      "/project/files"
    );
    return res.data;
  },
});

export const useProjectFiles = () => useQuery(getProjectFilesOptions);

export const useProjectFile = (path: string | undefined) =>
  useQuery({
    queryKey: [PROJECT_KEYS.GET_PROJECT_FILE_CONTENT, path],
    queryFn: async () => {
      const res = await DataServiceClient.get<string>("/project/file", {
        filePath: path!,
      });
      return res.data;
    },
    enabled: !!path,
  });

export const useProjectFileSave = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationKey: [PROJECT_KEYS.SAVE_PROJECT_FILE],
    mutationFn: async ({
      filePath,
      content,
    }: {
      filePath: string;
      content: string;
    }) => {
      const res = await DataServiceClient.put<string>("/project/file", {
        filePath,
        content,
      });
      return res.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [PROJECT_KEYS.GET_PROJECT_FILES],
      });
    },
  });
};

export const useProjectBuild = () => {
  const queryClient = getQueryClient();
  return useMutation({
    mutationKey: [PROJECT_KEYS.SAVE_PROJECT_FILE],
    mutationFn: async () => {
      const res = await DataServiceClient.put<
        | {
            output: string;
            errOutput: string;
            success: true;
          }
        | {
            output: string;
            success: false;
          }
      >("/project/command/build", {});
      return res.data;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [PROJECT_KEYS.GET_PROJECT_FILES],
      });
    },
  });
};
