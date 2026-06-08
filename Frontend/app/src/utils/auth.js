export const saveUserToLocalStorage = (result) => {
    localStorage.setItem('user', JSON.stringify(result.user))
    localStorage.setItem('token', JSON.stringify(result.token))
}