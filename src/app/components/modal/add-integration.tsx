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
import { Textarea } from "@/components/ui/textarea";
import { useGroups } from "@/rq/hooks/useGroups";
import { useIntegrations } from "@/rq/hooks/useIntegrations";
import { usePlatforms } from "@/rq/hooks/usePlatforms";
import {
  integrationSchema,
  type IntegrationSchemaType,
} from "@/schemas/integrations";
import { zodResolver } from "@hookform/resolvers/zod";
import { PlusIcon } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";

export function AddIntegrationModal() {
  const { platformsQuery } = usePlatforms();
  const { groupsQuery } = useGroups();
  const { createIntegrationMutation } = useIntegrations();
  const [open, setOpen] = useState(false);
  const form = useForm<IntegrationSchemaType>({
    resolver: zodResolver(integrationSchema),
    defaultValues: {
      name: "",
      description: "",
      platformId: "",
      yaml: "",
      notes: "",
      groupId: "",
    },
  });

  const platformId = form.watch("platformId");

  const allowedGroups = groupsQuery.data?.filter(
    (group) => group.platformId === platformId
  );

  const onOpenChange = (open: boolean) => {
    setOpen(open);
    form.reset();
  };

  const handleSubmit = (values: IntegrationSchemaType) => {
    // Handle form submission
    createIntegrationMutation.mutate(values, {
      onSuccess: () => {  
        setOpen(false);
        toast.success("Integration created successfully");
      },
      onError: (error) => {
        console.error("Error creating integration:", error);
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogTrigger asChild>
        <Button variant="outline" className="text-primary border-primary dark:border-primary">
          <PlusIcon /> Integration
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Create Integration</DialogTitle>
          <DialogDescription>
            Add details for new Integration. Click save when you're done.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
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
              name="groupId"
              disabled={!platformId}
              render={({ field }) => (
                <FormItem>
                  <FormLabel className="font-normal">Group</FormLabel>
                  <FormControl>
                    <Select
                      defaultValue={field.value}
                      onValueChange={field.onChange}
                      {...field}
                    >
                      <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select Group" {...field} />
                      </SelectTrigger>
                      <SelectContent>
                        {allowedGroups?.map((group) => (
                          <SelectItem key={group.id} value={group.id}>
                            {group.name}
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
                  <FormLabel>Name</FormLabel>
                  <FormControl>
                    <Input placeholder="Integration name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="description"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Input placeholder="Description" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="yaml"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>YAML</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="YAML"
                      className="max-h-96"
                      rows={20}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="notes"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Notes</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Notes"
                      className="max-h-96"
                      rows={20}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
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
