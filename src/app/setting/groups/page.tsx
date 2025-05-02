import { GroupList } from "@/app/components/integrations/group-list";
import { AddGroupModal } from "@/app/components/modal/add-group";

export default function Page() {
  return (
    <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
      <h1>Groups</h1>
      <div className="self-end">
        <AddGroupModal />
      </div>
      <GroupList />
    </div>
  );
}
