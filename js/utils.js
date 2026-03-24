export function salvarLocalStorage(key, value){
    localStorage.setItem(key, JSON.stringify(value));
}