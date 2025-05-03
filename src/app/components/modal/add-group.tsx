"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useGroups } from "@/rq/hooks/useGroups";
import { usePlatforms } from "@/rq/hooks/usePlatforms";
import { groupSchema, type GroupSchemaType } from "@/schemas/group";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function AddGroupModal() {
  const { platformsQuery } = usePlatforms();
  const { createGroupMutation } = useGroups();
  const [open, setOpen] = useState(false);
  const form = useForm<GroupSchemaType>({
    resolver: zodResolver(groupSchema),
    defaultValues: {
      name: "",
    },
  });
  const onOpenChange = (open: boolean) => {
    setOpen(open);
    form.reset();
  };
  const handleSubmit = (values: GroupSchemaType) => {
    // Handle form submission
    createGroupMutation.mutate(values, {
      onSuccess: () => {  
        setOpen(false);
        toast.success("Group created successfully");
      },
      onError: (error) => {
        console.error("Error creating group:", error);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-primary border-primary dark:border-primary">
          <PlusIcon /> Group
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px]">
        <Form {...form}>
          <DialogHeader>
            <DialogTitle>Create Group</DialogTitle>
            <DialogDescription>
              Add details for new Group. Click save when you're done.
            </DialogDescription>
          </DialogHeader>
          <form
            className="flex flex-col gap-4"
            onSubmit={form.handleSubmit(handleSubmit)}
          >
            <FormField
              control={form.control}
              name="platformId"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal">Platform</FormLabel>
                  <FormControl>
                    <Select
                      defaultValue={field.value}
                      onValueChange={field.onChange}
                      {...field}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Platform" {...field} />
                      </SelectTrigger>
                      <SelectContent>
                        {platformsQuery.data?.map((platform) => (
                          <SelectItem key={platform.id} value={platform.id}>
                            {platform.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </FormControl>
                  <FormMessage className="font-normal" />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal">
                    Title
                    <span> *</span>
                  </FormLabel>
                  <FormControl>
                    <Input
                      type="text"
                      placeholder="Enter group title"
                      className="h-12"
                      {...field}
                    />
                  </FormControl>
                  <FormMessage className="font-normal" />
                </FormItem>
              )}
            />
            <DialogFooter>
              <Button type="submit">Save</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
