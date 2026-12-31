import Link from 'next/link'; // The Add Users button is a link to the form route

// Users management SCREEN: header (title + add button) and records table.
// ALL UI code lives here — the route file only renders this screen.
const UsersScreen = () => {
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

      {/* Records table (body arrives with the database videos) */}
      <div className="mt-10">
        <table className="custom-table">
          <thead className="border-y-2 border-gray-400">
            <tr>
              <th>Serial Number</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>
        </table>
      </div>
    </div>
  );
};

export default UsersScreen;