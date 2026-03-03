
export const userService = {
    async getUserById( id: string){
        if(id ==="1"){
            return{
                id,
                name: "Sarvesh with Id 1",
                email: "email 1",
            };
        }
        if(id ==="2"){
            return null
        }
        
        return {
            id,
            name: "Default user",
            email:" default email"
        };
    },
};