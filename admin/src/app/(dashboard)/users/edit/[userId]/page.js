import EditUser from '../../../../../screens/users/edit'; // 5 levels up: [userId] → edit → users → (dashboard) → app → src

// Thin route file for the DYNAMIC edit-user route: /users/edit/[userId].
// Next.js automatically passes `params` (params.userId = id from the URL) —
// we forward it to the screen component.
const EditUserPage = async ({ params }) => (
  <>
    <EditUser params={params} />
  </>
);

export default EditUserPage;