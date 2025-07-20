export const LoginStart =(userCredentials)=>({
    type:"LOGIN_START"
})


export const Loginsucces = (user)=>({
    type:"LOGIN_SUCCESS",
    payload: user,
})

export const Loginfailure = ()=>({
    type:"LOGIN_FAILURE",
  
})
export const Logout = ()=>({
    type:"LOG_OUT",
  
})