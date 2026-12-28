
export function obterHeaders(token) {
    if(token) {
        return { Authorization: token };
    }
    else {
        return { };
    } 
}