import prisma from "../config/prisma";
import bcrypt from "bcryptjs";
import { RegistrationPayload, User } from "../types";
import { hashPassword } from "../utils/hashPassword";

// Create a new user
export const createUser = async (
  userData: RegistrationPayload
): Promise<User> => {
  const hashedPassword = await hashPassword(userData.password);

  const user = await prisma.user.create({
    data: {
      name: userData.name,
      email: userData.email,
      password: hashedPassword
    }
  });

  return user;
};

// Find user by email (used for login)
export const findUserByEmail = async (email: string): Promise<User | null> => {
  return prisma.user.findUnique({
    where: { email }
  });
};

// Find user by id (exclude password)
export const findUserById = async (id: number) => {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      updatedAt: true
    }
  });
};

// Verify password
export const verifyPassword = async (
  plainPassword: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(plainPassword, hashedPassword);
};
