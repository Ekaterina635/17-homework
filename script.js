//1
const numbers = [ 1, 2, 3, 4, 5];
const cubes = numbers.map(n => n*n*n);
console.log(cubes);

//2
const student = {
    name: 'John Doe',
    greet: function() {
        console.log(this); 
        setTimeout(() => {
            console.log(`Hello, dear student ${this.name}`);
        }, 1000);
        setTimeout(() => {
        console.log('Welcome back!');
        }, 3000);
    }
};
student.greet()
//в примере в уроке уже была одна секунда, захотелось попробовать и другой время

//3
const applyToAll = (fn, arr) => arr.map(element => fn(element));
const arguments = [1, 2, 3, 4, 5];
const tripple = x => x * 3;
const trippledNumbers = applyToAll(tripple, arguments);
console.log(trippledNumbers);

