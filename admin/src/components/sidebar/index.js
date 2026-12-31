import Link from 'next/link';   // Single-page routing between admin sections
import Image from 'next/image'; // Optimized image component
import { HomeIcon, UsersIcon, SwatchIcon, ShoppingBagIcon } from '../icons'; // Heroicons library

// Menu items array with icons: adding a section later = one array entry (DRY).
// The icon property STORES A COMPONENT REFERENCE (rendered below as <menuItem.icon />).
const menuItems = [
  { text: 'Dashboard', url: '/', icon: HomeIcon },
  { text: 'Users', url: '/users', icon: UsersIcon },
  { text: 'Product Type', url: '/product-type', icon: SwatchIcon },
  { text: 'Products', url: '/products', icon: ShoppingBagIcon },
];

// Sidebar component: brand title + icon navigation menu + logged-in user card
export default function Sidebar() {
  return (
    <div className="sidebar-main">
      {/* Brand title of the platform */}
      <div className="p-4 m-4">
        <h1 className="text-3xl font-semibold">eStore</h1>
      </div>

      {/* Navigation menu rendered from the menuItems array */}
      <ul className="mx-auto text-lg flex flex-col">
        {menuItems.map((menuItem, key) => (
          <li key={key} className="w-full">
            {/* flex (from globals.css) keeps icon + text on ONE line */}
            <div className="sidebar-list-item">
              {/* Render the icon component stored in the array entry */}
              <span className="mx-2">
                <menuItem.icon />
              </span>
              <Link href={menuItem.url}>{menuItem.text}</Link>
            </div>
          </li>
        ))}
      </ul>

      {/* Logged-in user card pinned to the bottom (dynamic once auth lands in module 5) */}
      <div className="sidebar-user-card">
        <div className="flex flex-row m-5 mb-8">
          <Image
            src="/user.svg"
            alt="user avatar"
            width={50}
            height={50}
            className="border-gray-600 rounded-full border-2"
          />
          <div className="m-auto text-lg">John Doe</div>
        </div>
      </div>
    </div>
  );
}