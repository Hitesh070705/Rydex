import NextAuth from "next-auth"
import Credentials from "next-auth/providers/credentials"
import connectDb from "./lib/db"
import User from "./models/user.model"
import bcrypt from "bcryptjs"
import Google from "next-auth/providers/google"
 
export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
  credentials: {
    email: {
      type: "email",
      label: "Email",
      placeholder: "johndoe@gmail.com",
    },
    password: {
      type: "password",
      label: "Password",
      placeholder: "*****",
    },
  },
 async authorize(credentials, request) {
      if(!credentials.email || !credentials.password){
        throw Error("missing credentials")
      }
      const email=credentials.email;
      const password=credentials.password as string
      await connectDb()
      const user=await User.findOne({email})
      if(!user){
        throw Error("user doesn't exist!")
      }
      const isMatch=await bcrypt.compare(password,user.password)
      if(!isMatch){
         throw Error("incorrect Password")
      }
      return {
        id:user._id,
        name:user.name,
        email:user.email,
        role:user.role
      }
  },
}),
Google({
    clientId:process.env.GOOGLE_CLIENT_ID,
    clientSecret:process.env.GOOGLE_CLIENT_SECRET
})
  ],
  callbacks:{
    async signIn({user,account}){
      if(account?.provider=="google"){
        await connectDb()
        let dbUser=await User.findOne({email:user.email})
        if(!dbUser){
            dbUser = await User.create({
                name:user.name,
                email:user.email
            })
        }
    
        user.id=dbUser._id.toString() // was dbUser._id (ObjectId) — must be string for JWT/session
        user.role=dbUser.role
      }

      return true
    },
   async jwt({token,user}){
    if(user){
   token.name=user.name,
      token.id=user.id,
      token.email=user.email,
      token.role=user.role
    }
   return token
   },
   async session ({token,session}){

    if(session.user){
        session.user.name=token.name,
        session.user.id=token.id as string,
        session.user.email=token.email as string,
        session.user.role=token.role as string
    }
    return session
   }

  },
  // pages.signIn/error pointed at "/signin", but no /signin route exists in this app
  // (auth is modal-driven), which caused the "GET /signin?error=Configuration 404" loop
  // after any auth error. Removed so Auth.js falls back to its built-in error handling.
  // If you want a custom error page instead, create app/signin/page.tsx and re-add:
  // pages: { signIn: "/signin", error: "/signin" },
  session:{
    strategy:"jwt",
    maxAge:10*24*60*60
  },
  secret:process.env.AUTH_SECRET
})














// import NextAuth from "next-auth"
// import Credentials from "next-auth/providers/credentials"
// import connectDb from "./lib/db"
// import User from "./models/user.model"
// import bcrypt from "bcryptjs"
// import Google from "next-auth/providers/google"
 
// export const { handlers, signIn, signOut, auth } = NextAuth({
//   providers: [
//     Credentials({
//   credentials: {
//     email: {
//       type: "email",
//       label: "Email",
//       placeholder: "johndoe@gmail.com",
//     },
//     password: {
//       type: "password",
//       label: "Password",
//       placeholder: "*****",
//     },
//   },
//  async authorize(credentials, request) {
//       if(!credentials.email || !credentials.password){
//         throw Error("missing credentials")
//       }
//       const email=credentials.email;
//       const password=credentials.password as string
//       await connectDb()
//       const user=await User.findOne({email})
//       if(!user){
//         throw Error("user doesn't exist!")
//       }
//       const isMatch=await bcrypt.compare(password,user.password)
//       if(!isMatch){
//          throw Error("incorrect Password")
//       }
//       return {
//         id:user._id,
//         name:user.name,
//         email:user.email,
//         role:user.role
//       }
//   },
// }),
// Google({
//     clientId:process.env.GOOGLE_CLIENT_ID,
//     clientSecret:process.env.GOOGLE_CLIENT_SECRET
// })
//   ],
//   callbacks:{
//     async signIn({user,account}){
//       if(account?.provider=="google"){
//         await connectDb()
//         let dbUser=await User.findOne({email:user.email})
//         if(!dbUser){
//             dbUser = await User.create({
//                 name:user.name,
//                 email:user.email
//             })
//         }
    
//         user.id=dbUser._id
//         user.role=dbUser.role
//       }

//       return true
//     },
//    async jwt({token,user}){
//     if(user){
//    token.name=user.name,
//       token.id=user.id,
//       token.email=user.email,
//       token.role=user.role
//     }
//    return token
//    },
//    async session ({token,session}){

//     if(session.user){
//         session.user.name=token.name,
//         session.user.id=token.id as string,
//         session.user.email=token.email as string,
//         session.user.role=token.role as string
//     }
//     return session
//    }

//   },
//   pages:{
//     signIn:"/signin",
//     error:"/signin"
//   },
//   session:{
//     strategy:"jwt",
//     maxAge:10*24*60*60
//   },
//   secret:process.env.AUTH_SECRET
// })





// import NextAuth from "next-auth"
// import Credentials from "next-auth/providers/credentials"
// import connectDb from "./lib/db"
// import User from "./models/user.model"
// import bcrypt from "bcryptjs"
// import Google from "next-auth/providers/google"
 
// export const { handlers, signIn, signOut, auth } = NextAuth({
//   providers: [
//     Credentials({
//   credentials: {
//     email: {
//       type: "email",
//       label: "Email",
//       placeholder: "johndoe@gmail.com",
//     },
//     password: {
//       type: "password",
//       label: "Password",
//       placeholder: "*****",
//     },
//   },
//  async authorize(credentials, request) {
//       if(!credentials.email || !credentials.password){
//         throw Error("missing credentials")
//       }
//       const email=credentials.email;
//       const password=credentials.password as string
//       await connectDb()
//       const user=await User.findOne({email})
//       if(!user){
//         throw Error("user doesn't exist!")
//       }
//       const isMatch=await bcrypt.compare(password,user.password)
//       if(!isMatch){
//          throw Error("incorrect Password")
//       }
//       return {
//         id:user._id,
//         name:user.name,
//         email:user.email,
//         role:user.role
//       }
//   },
// }),
// Google({
//     clientId:process.env.GOOGLE_CLIENT_ID,
//     clientSecret:process.env.GOOGLE_CLIENT_SECRET
// })
//   ],
//   callbacks:{
//     async signIn({user,account}){
//       if(account?.provider=="google"){
//         await connectDb()
//         const dbUser=await User.findOne({email:user.email})
//         if(!dbUser){
//             await User.create({
//                 name:user.name,
//                 email:user.email
//             })
//         }
    
//         user.id=dbUser._id
//         user.role=dbUser.role
//       }

//       return true
//     },
//    async jwt({token,user}){
//     if(user){
//    token.name=user.name,
//       token.id=user.id,
//       token.email=user.email,
//       token.role=user.role
//     }
//    return token
//    },
//    async session ({token,session}){

//     if(session.user){
//         session.user.name=token.name,
//         session.user.id=token.id as string,
//         session.user.email=token.email as string,
//         session.user.role=token.role as string
//     }
//     return session
//    }

//   },
//   pages:{
//     signIn:"/signin",
//     error:"/signin"
//   },
//   session:{
//     strategy:"jwt",
//     maxAge:10*24*60*60
//   },
//   secret:process.env.AUTH_SECRET
// })