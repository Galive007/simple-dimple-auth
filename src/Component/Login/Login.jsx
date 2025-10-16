import { GithubAuthProvider, GoogleAuthProvider, signInWithPopup, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firebase/firebase.init';

const provider = new GoogleAuthProvider();
const githubProvider = new GithubAuthProvider();
githubProvider.addScope('user:email');
const Login = () => {
    const [user, setUser] = useState(null)
    const handleGoogleLogIn = () => {
        signInWithPopup(auth, provider)
            .then(result => {
                console.log(result.user);
                setUser(result.user)
            })
            .catch(error => {
                console.log(error);

            })
    }
    const handleGithubLogin = () => {
        signInWithPopup(auth, githubProvider)
            .then(result => {
                console.log(result.user);

                setUser(result.user)
            })
            .catch(error => console.log(error)
            )
    }
    const handleLogOut = () => {
        signOut(auth)
            .then(() => {
                setUser(null)
            })
            .catch(error => {
                console.log(error);

            })
    }
    return (
        <div>
            {/* <h2>Login with Google</h2> */}
            {/* <button onClick={handleGoogleLogIn} className='btn'>Login with Google</button>
            <button onClick={handleLogOut} className='btn'>LogOut</button> */}
            {
                user ?
                    <button onClick={handleLogOut} className='btn'>LogOut</button> :
                    <>
                        <button onClick={handleGoogleLogIn} className='btn'>Login with Google</button>
                        <button onClick={handleGithubLogin} className='btn'>Login with Github</button>
                    </>
            }
            {user && <div>
                <h2>{user.displayName}</h2>
                <h2>{user.email}</h2>
                <img src={user.photoURL} alt="" />
            </div>
            }
        </div>
    );
};

export default Login;