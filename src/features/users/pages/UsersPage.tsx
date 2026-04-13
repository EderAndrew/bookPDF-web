import { InviteForm } from '../components/InviteForm'
import { UserTable } from '../components/UserTable'

export function UsersPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Team Members</h1>
          <p className="text-muted-foreground text-sm mt-1">
            Manage who has access to your workspace
          </p>
        </div>
        <InviteForm />
      </div>
      <UserTable />
    </div>
  )
}
