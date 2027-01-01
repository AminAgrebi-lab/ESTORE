import Label from '../../../components/ui/label';
import { Input } from '../../../components/ui/input';
import { Button } from '../../../components/ui/button';
import { createUser } from '../../../actions/user-actions'; // The server action

// Add User SCREEN: receives searchParams from the route file so server-side
// validation errors (redirect ?errorMessage=...) render inside the form.
const AddUser = ({ searchParams }) => {
  // Extract ONLY the error message sent by the server action redirect
  const { errorMessage } = searchParams;

  return (
    <div>
      {/* Page title */}
      <h1 className="text-3xl font-semibold p-2">Add User</h1>

      {/* Form wired to the createUser server action */}
      <form action={createUser} className="grid gap-x-6 gap-y-10 mt-10 grid-cols-2 px-2">
        {/* Server-side validation error box — rendered ONLY when errorMessage exists */}
        {errorMessage && (
          <div className="col-span-2 border border-red-500 rounded-xl px-5 py-3 bg-red-50 w-fit">
            <span className="text-red-500 col-span-2 text-md my-0 font-medium">
              {errorMessage}
            </span>
          </div>
        )}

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

        {/* Submit button sized across both grid columns */}
        <Button type="submit" className="w-52 col-span-2 mt-2">
          Submit
        </Button>
      </form>
    </div>
  );
};

export default AddUser;