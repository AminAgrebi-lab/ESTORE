import UsersScreen from '../../../screens/users'; // THREE levels up: users → (dashboard) → app → src

// Thin route file (lecture best practice): renders the screen only.
const UsersPage = () => (
  <>
    <UsersScreen />
  </>
);

export default UsersPage;