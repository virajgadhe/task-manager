import bcrypt from "bcryptjs";

const DEFAULT_SALT = 10;

export const hashPassword = async (
  password: string,
  salt: number = DEFAULT_SALT
) => {
  return bcrypt.hash(password, salt);
};
