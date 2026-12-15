import { betterAuth } from "better-auth";
import { admin } from "better-auth/plugins";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { createAccessControl } from "better-auth/plugins/access";
import { defaultStatements, adminAc } from "better-auth/plugins/admin/access";

const client = new MongoClient(process.env.MONGODB_URI);
export const db = client.db(process.env.AUTH_USER);

const ac = createAccessControl(defaultStatements);

const adminRole = ac.newRole({
  ...adminAc.statements,
});

const userRole = ac.newRole({});
const vendorRole = ac.newRole({});

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, {
    client,
  }),

  trustedOrigins: [
    "http://localhost:3000",
    "https://ph-assinment-10-frontend.vercel.app",
  ],
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            role: user.accountType === "vendor" ? "vendor" : "user",
          },
        }),
      },
    },
  },

  emailAndPassword: {
    enabled: true,
  },

  plugins: [
    admin({
      ac,
      roles: {
        admin: adminRole,
        user: userRole,
        vendor: vendorRole,
      },
      defaultRole: "user",
      adminRoles: ["admin"],
    }),
  ],

  user: {
    changeEmail: {
      enabled: true,
      updateEmailWithoutVerification: true,
    },
    additionalFields: {
      accountType: {
        type: "string",
        required: false,
        defaultValue: "user",
        input: true,
      },
      status: {
        type: "string",
        required: false,
        defaultValue: "pending",
        input: false,
      },
      phone: {
        type: "string",
        required: false,
        input: true,
      },
      companyName: {
        type: "string",
        required: false,
        input: true,
      },
      businessType: {
        type: "string",
        required: false,
        input: true,
      },
      businessAddress: {
        type: "string",
        required: false,
        input: true,
      },
      businessDescription: {
        type: "string",
        required: false,
        input: true,
      },
    },
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },
});
