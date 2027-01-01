import Label from '../../../components/ui/label';        // Reusable label
import { Input } from '../../../components/ui/input';    // Reusable input
import { Button } from '../../../components/ui/button';  // Reusable button

// Edit User SCREEN: same form layout as Add User (component library makes
// the copy cheap). Differences per the lecture:
//  - title is "Edit User"
//  - NO form action yet (the update action arrives in the next videos)
//  - error box disabled for now
// The params prop carries the dynamic userId — used by the fetch next lecture.
const EditUser = ({ params }) => {
  return (
    <div>
      {/* Page title */}
      <h1 className="text-3xl font-semibold p-2">Edit User</h1>

      {/* Form WITHOUT action for now — wiring arrives with updateUser */}
      <form className="grid gap-x-6 gap-y-10 mt-10 grid-cols-2 px-2">
        {/* Username field */}
        <div className="grid gap-2">
          <Label htmlFor="username" required>Username</Label>
          <Input id="username" type="text" name="username" placeholder="Enter username" />
        </div>

        {/* User type dropdown */}
        <div className="grid gap-2">
          <Label htmlFor="userType" required>User Type</Label>
          <select id="userType" name="userType" className="custom-input bg-white cursor-pointer appearance-none">
            <option value="">Select user type</option>
            <option value="super admin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="manager">Manager</option>
          </select>
        </div>

        {/* Password field */}
        <div className="grid gap-2">
          <Label htmlFor="password" required>Password</Label>
          <Input id="password" type="password" name="password" placeholder="example@123" />
        </div>

        {/* Confirm password field */}
        <div className="grid gap-2">
          <Label htmlFor="confirmPassword" required>Confirm Password</Label>
          <Input id="confirmPassword" type="password" name="confirmPassword" placeholder="Re-enter the password" />
        </div>

        {/* Submit button sized across both grid columns (no action behind it yet) */}
        <Button type="submit" className="w-52 col-span-2 mt-2">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default EditUser;