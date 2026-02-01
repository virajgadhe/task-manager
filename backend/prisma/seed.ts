import { hashPassword } from "../src/utils/hashPassword";
import prisma from "../src/config/prisma";

const seedDatabase = async () => {
  if (process.env.NODE_ENV !== "development") {
    console.error("Seed script should only run in development environment");
    process.exit(1);
  }

  console.log("Seeding database...");

  // Clear existing data
  await prisma.task.deleteMany();
  await prisma.user.deleteMany();

  console.log("Cleared existing users and tasks");

  // Create users
  const seedPassword = "password123";
  const hashedPassword = await hashPassword(seedPassword);

  const user1 = await prisma.user.create({
    data: {
      email: "viraj@example.com",
      name: "Viraj Patil",
      password: hashedPassword
    }
  });

  const user2 = await prisma.user.create({
    data: {
      email: "jay@example.com",
      name: "Jay Shinde",
      password: hashedPassword
    }
  });

  console.log(`Created users: ${user1.email}, ${user2.email}`);

  // Create tasks for user1
  const user1Tasks = await prisma.task.createMany({
    data: [
      {
        name: "Review emails",
        priority: "low",
        done: true,
        userId: user1.id
      },
      {
        name: "Prepare daily standup notes",
        priority: "medium",
        done: true,
        userId: user1.id
      },
      {
        name: "Complete API integration",
        priority: "high",
        done: false,
        userId: user1.id
      }
    ]
  });

  // Create tasks for user2
  const user2Tasks = await prisma.task.createMany({
    data: [
      {
        name: "Test delete & update flows",
        priority: "high",
        done: false,
        userId: user2.id
      },
      {
        name: "Refactor backend services",
        priority: "medium",
        done: false,
        userId: user2.id
      }
    ]
  });

  console.log(`Created ${user1Tasks.count + user2Tasks.count} tasks for users`);
  console.log("Seeding completed!");
};

seedDatabase()
  .catch((e) => {
    console.error("Seeding failed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
