'use server'; // ✅ MUST be the very first line of the file —
              // the lecture's mysterious error came from a typo in this directive!

import { revalidatePath } from 'next/cache';    // Server cache invalidation
import { redirect } from 'next/navigation';      // Server-side navigation
import { db } from '../lib/db';                  // Shared Prisma client instance

// Server action: inserts a new admin user into the AdminUser table.
// Wired to the Add User form via the form's `action` attribute.
export const createUser = async (formData) => {
  // Gather the form values into a plain object FIRST —
  // when validations arrive later, managing an object is far easier
  // than reading formData directly everywhere (lecture's own reasoning).
  const data = {
    username: formData.get('username'),
    userType: formData.get('userType'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  };

  // Insert the record into the AdminUser table via Prisma
  await db.adminUser.create({
    data: {
      userName: data.username,
      userType: data.userType,
      password: data.password, // ⚠️ PLAIN TEXT for now — hashing arrives next lecture!
    },
  });

  // Refresh the users list cache, then navigate back to /users
  // (Post/Redirect/Get pattern: prevents double submissions on refresh)
  revalidatePath('/users', 'page');
  redirect('/users');
};