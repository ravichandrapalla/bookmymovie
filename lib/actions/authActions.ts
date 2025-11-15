"use server";
import prisma from "../prisma";
import bcrypt from "bcryptjs";
import { z } from "zod";

const signupSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().optional(),
});

export async function signup(formData: FormData) {
  const data = signupSchema.parse(Object.fromEntries(formData));
  const hashedPassword = bcrypt.hashSync(data.password, 10);
  await prisma.user.create({
    data: { email: data.email, password: hashedPassword, name: data.name },
  });
}
