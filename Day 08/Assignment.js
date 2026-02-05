//JavaScript Day 8 - Assignment
//Part 1: The this Keyword
//Q1
const car = {
    brand: "Toyota",
    model: "Fortuner",
    price: 25000,
    displayInfo(){
        console.log(`Brand:${this.brand},Model:${this.model},Price:${this.price}`);
        
    },
    applyDiscount(percentage){
        this.price-=(this.price*percentage/100);
        console.log("Applied Discount:",this.price)
    }
}   
car.displayInfo();
car.applyDiscount(30);

//Q2
const student2 = {
    name: "Farhan",
    subjects:[
        {name:"Math",marks:85},
        {name:"Science",marks:95},
        {name:"English",marks:88},
        
    ],
    calculateAverage(){
        this.subjects= (this.subjects[0].marks+this.subjects[1].marks+this.subjects[2].marks)/3;
        console.log("Average marks:",this.subjects)
    },
    displayReport(){
             (this.name,`Average marks:`,this.subjects);
           
    }
}
student2.calculateAverage();
student2.displayReport();