import AddUser from '../../../../screens/users/add'; // FOUR levels up: add → users → (dashboard) → app → src

// Thin route file: renders the Add User screen only.
const AddUserPage = () => (
  <>
    <AddUser />
  </>
);

export default AddUserPage;