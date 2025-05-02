"use client";
import { Button } from "@/components/ui/button";

export function GroupList() {

  return (
    <div>
      <h1>Integrations</h1>
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Description</th>
            <th>Platform</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
            <tr >
              <td>integration.name</td>
              <td>integration.description</td>
              <td>integration.platform</td>
              <td>
                <Button >View</Button>
                <Button >Edit</Button>
                <Button >Delete</Button>
              </td>
            </tr>
        </tbody>
      </table>
    </div>
  );
}