import Link from 'next/link'; // The Add Users button + per-row Edit links
import { getUsers } from '../../actions/user-actions'; // Server-side data fetch
import { EditIcon, DeleteIcon } from '../../components/icons'; // Action icons
import { Button } from '../../components/ui/button'; // Reusable button (restyled per row)

// Users management SCREEN — now an ASYNC server component:
// it awaits the users list directly from the database (no client fetch,
// no intermediate API — the App Router data pattern).
const UsersScreen = async () => {
  // Fetch all admin user records via the server action
  const users = await getUsers();

  return (
    <div>
      {/* Header row: page title left, add-users button right */}
      <div className="flex justify-between">
        <h1 className="font-semibold text-2xl p-2">User Management</h1>

        <Link href="/users/add" className="custom-primary-btn">
          Add Users
        </Link>
      </div>

      {/* Separator between header and records table */}
      <hr className="my-5" />

      {/* Records table: body now rendered from the database rows */}
      <div className="mt-10">
        <table className="custom-table">
          <thead className="border-y-2 border-gray-400">
            <tr>
              <th>Serial Number</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>

          {/* One row per user record from the AdminUser table */}
          <tbody className="text-gray-700 font-medium text-lg text-center">
            {users.map((user, key) => (
              <tr key={user.id}>
                {/* Serial number = index + 1 (lecture's formula) */}
                <td>{key + 1}</td>
                <td>{user.userName}</td>

                {/* Actions cell: edit link + delete button with icons */}
                <td className="flex items-center justify-center gap-x-3">
                  <Link href={`/users/edit/${user.id}`} className="w-fit">
                    <EditIcon />
                  </Link>
                  {/* Button restyled via className override — works because
                      custom-submit-btn lives in the components layer */}
                  <Button className="bg-transparent p-0 px-2 border-none text-red-500">
                    <DeleteIcon />
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default UsersScreen;