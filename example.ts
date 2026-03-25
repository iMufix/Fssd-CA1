class User{
    fName: string;
    lName: string;
    age: number;

    constructor(fName: string, lName: string, age: number){
        this.fName = fName;
        this.lName = lName;
        this.age = age;
    }

    getAge(){
        return this.age;    
    }
    getInfo(){
        return `Name : ${this.fName}`
    }

}

class Admin extends User{
   role:string;
    constructor(fName: string, lName: string, age: number,role:string){
         super(fName,lName,age)
         this.role = role;
         
}
  getInfo(){
        return `Name : ${this.fName} Role : ${this.role}`
    }

}

let user1 = new User('Mufid','Mohd',25)
let user2 = new Admin('Mufid','Mohd',25,'Administator')

console.log(user1.age)
console.log("hii hello")
console.log(user2.getInfo())