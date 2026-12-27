import Link from 'next/link';   // Single-page routing between admin sections
import Image from 'next/image'; // Optimized image component

// Menu items array: adding a section later = one array entry (DRY)
const menuItems = [
  { text: 'Dashboard', url: '/' },
  { text: 'Users', url: '/users' },
  { text: 'Product Type', url: '/product-type' },
  { text: 'Products', url: '/products' },
];

// Sidebar component: styled with the custom @layer classes from globals.css
// (sidebar-main / sidebar-list-item / sidebar-user-card).
export default function Sidebar() {
  return (
    // Container: full-height white column with shadow and rounded corners
    <div className="sidebar-main">
      {/* Brand title of the platform */}
      <div className="p-4 m-4">
        <h1 className="text-3xl font-semibold">eStore</h1>
      </div>

      {/* Navigation menu rendered from the menuItems array */}
      <ul className="mx-auto text-lg flex flex-col">
        {menuItems.map((menuItem, key) => (
          <li key={key} className="w-full">
            {/* Custom class: padding, rounding and hover highlight */}
            <div className="sidebar-list-item">
              <Link href={menuItem.url}>{menuItem.text}</Link>
            </div>
          </li>
        ))}
      </ul>

      {/* Logged-in user card pinned to the bottom (mt-auto inside the class) */}
      <div className="sidebar-user-card">
        <div className="flex flex-row m-5 mb-8">
          <Image
            src="/user.svg"
            alt="user avatar"
            width={50}
            height={50}
            className="border-gray-600 rounded-full border-2"
          />
          {/* Dummy name until authentication makes it dynamic (module 5) */}
          <div className="m-auto text-lg">John Doe</div>
        </div>
      </div>
    </div>
  );
}