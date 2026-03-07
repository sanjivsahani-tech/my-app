export const isAUth = ()=>{
    let token = localStorage.getItem('token')
    return token ? true : false 
}
//  
