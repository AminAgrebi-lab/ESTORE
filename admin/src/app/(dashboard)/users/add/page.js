import AddUser from '../../../../screens/users/add'; // index.jsx resolves automatically

// Thin route file: Next.js app router pages receive the `searchParams` prop
// automatically — we forward it to the screen so validation errors can render.
const AddUserPage = ({ searchParams }) => (
  <>
    <AddUser searchParams={searchParams} />
  </>
);

export default AddUserPage;