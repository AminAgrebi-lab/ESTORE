import Link from 'next/link'; // The Add Users button is actually a link to the form page

// Users management page: header (title + add button) and a records table.
// Lives inside the (dashboard) route group → inherits the Sidebar layout for free.
const UsersPage = () => {
  return (
    <div>
      {/* Header row: page title on the left, add-users button on the right */}
      <div className="flex justify-between">
        <h1 className="font-semibold text-2xl p-2">User Management</h1>

        {/* Styled link acting as the primary action button —
            will point to the add-user form page (built in the next videos) */}
        <Link href="/users/add" className="custom-primary-btn">
          Add Users
        </Link>
      </div>

      {/* Separator between the header and the records table */}
      <hr className="my-5" />

      {/* Records table wrapper (spacing per the lecture) */}
      <div className="mt-20">
        <table className="custom-table">
          {/* Header row with top/bottom borders to differentiate it */}
          <thead className="border-y-2 border-gray-400">
            <tr>
              <th>Serial Number</th>
              <th>Username</th>
              <th>Action</th>
            </tr>
          </thead>
          {/* Table body will be included and styled once we have data (DB videos) */}
        </table>
      </div>
    </div>
  );
};

export default UsersPage;