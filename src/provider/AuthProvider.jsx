
import { createContext, useEffect, useState } from "react";
export const AuthContext = createContext();
import { createUserWithEmailAndPassword, getAuth, onAuthStateChanged, signInWithEmailAndPassword, signOut } from "firebase/auth";
import app from "../firebase/firebase.config";

const auth = getAuth(app);
const AuthProvider = ({children}) => {
    const [user, setUser] =useState(null);
    const [loading, setLoading] = useState(true);


    console.log(loading,user);

    const   createUser = (email,password) =>{
        setLoading(true);
        return createUserWithEmailAndPassword (auth, email, password);
    };


    // signIn
    const signIn =(email,password)=>{
        setLoading(true);
        return signInWithEmailAndPassword(auth,email,password);
    };


    // LogOUt function
    const logOut=()=>{
        return signOut(auth);
    }

    useEffect(() =>{
        const unsubscribe = onAuthStateChanged(auth,(currentUser) =>{
            setUser(currentUser);
            setLoading(false);
        });
        return() =>{
            unsubscribe();
        };
    },[]);
       

    const authData={
        user,
        setUser,
        createUser,
        logOut,
        signIn,
        loading,
        setLoading,
    };
    return <AuthContext value={authData}>
            {children}
    </AuthContext>
        
};

export default AuthProvider;