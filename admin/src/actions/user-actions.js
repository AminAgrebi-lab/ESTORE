'use server'; // ✅ MUST remain the very first line

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcrypt';
import { db } from '../lib/db';

// Server action: inserts a new admin user with a HASHED password,
// AFTER validating that the username is not already taken.
export const createUser = async (formData) => {
  // Gather form values into an object first (validations-friendly structure)
  const data = {
    username: formData.get('username'),
    userType: formData.get('userType'),
    password: formData.get('password'),
    confirmPassword: formData.get('confirmPassword'),
  };

  // ✅ VALIDATION 1 — duplicate username check BEFORE any database write.
  // findUnique searches by the @unique schema field (userName);
  // it returns null when no such user exists.
  const existingUser = await db.adminUser.findUnique({
    where: { userName: data.username },
  });

  // If the user already exists: EXIT the action early (early return) and
  // send the error message back to the form via search params in the URL.
  if (existingUser) {
    return redirect('/users/add?errorMessage=username already exists');
  }

  // Hashing pipeline (from the previous lecture): salt → hash → store hash only
  const salt = bcrypt.genSaltSync(5);
  const hashedPassword = await bcrypt.hash(data.password, salt);

  // Insert the new admin user record
  await db.adminUser.create({
    data: {
      userName: data.username,
      userType: data.userType,
      password: hashedPassword,
    },
  });

  // Refresh the users list cache, then navigate back (Post/Redirect/Get)
  revalidatePath('/users', 'page');
  redirect('/users');
};

// Server action: fetches every admin user record for the users table.
// Called DIRECTLY from the async server component (no HTTP round-trip).
export const getUsers = async () => {
  const users = await db.adminUser.findMany();
  return users;
};