import NextAuth from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"

export const authOptions = {
  session: {
    strategy: "jwt",
  },
  providers: [
    CredentialsProvider({
      name: "Credentials",
      async authorize(credentials, req) {
        // Aquí iría la lógica de autenticación real
        // En este ejemplo, solo simulamos la autenticación con usuarios predefinidos
        const { username, password } = credentials

        const USERS = {
          admin: { password: "admin", role: "rrhh-admin" },
          supervisor: { password: "supervisor", role: "supervisor" },
          empleado: { password: "empleado", role: "employee" },
        }

        const user = USERS[username]

        if (user && user.password === password) {
          return {
            employeeId: "E001", // ID fijo para simulación
            name: username,
            role: user.role,
            email: `${username}@911.gob.do`,
          }
        }

        return null
      },
    }),
  ],
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.employeeId = user.employeeId
        token.role = user.role
      }
      return token
    },
    async session({ session, token }) {
      session.user.employeeId = token.employeeId
      session.user.role = token.role
      return session
    },
  },
  pages: {
    signIn: "/login",
  },
}

const handler = NextAuth(authOptions)

export { handler as GET, handler as POST }
