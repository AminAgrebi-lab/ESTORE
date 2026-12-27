import Sidebar from '../../components/sidebar';

// ROUTE GROUP LAYOUT: wraps every page inside the (dashboard) folder
// with the Sidebar + main content area. Pages outside this group
// (e.g. /login, /register) will NOT render this layout.
export default function DashboardLayout({ children }) {
  return (
    // 12-column grid: sidebar takes 2 cols, content takes 10 cols
    <div className="grid grid-cols-12">
      {/* Sidebar — 2 columns wide */}
      <div className="col-span-2">
        <Sidebar />
      </div>

      {/* Main content area — 10 columns wide, with spacing,
          borders and shadow to visually separate it from the sidebar */}
      <div className="col-span-10 p-6 my-6 mr-8 border border-gray-300 rounded-xl shadow-lg">
        {children}
      </div>
    </div>
  );
}