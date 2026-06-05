let vertexString = prompt("Введите координаты вершин треугольника через пробел 6 чисел");

let vertexArray = vertexString.split(" ");

if (vertexArray.length !== 6) {
alert("введите 6 чисел");
} else {
let triangle = {
a: {
x: +vertexArray[0],
y: +vertexArray[1]
},
b: {
x: +vertexArray[2],
y: +vertexArray[3]
},
c: {
x: +vertexArray[4],
y: +vertexArray[5]
},
get ab() {
return Math.sqrt(Math.pow(this.a.x - this.b.x, 2) + Math.pow(this.a.y - this.b.y, 2));
},
get ac() {
return Math.sqrt(Math.pow(this.a.x - this.c.x, 2) + Math.pow(this.a.y - this.c.y, 2));
},
get bc() {
return Math.sqrt(Math.pow(this.b.x - this.c.x, 2) + Math.pow(this.b.y - this.c.y, 2));
},
get perimeter() {
return this.ab + this.ac + this.bc;
},
get area() {
let p = this.perimeter / 2;
return Math.sqrt(p * (p - this.ab) * (p - this.ac) * (p - this.bc));
},
isIsosceles() {
return (this.ab === this.ac || this.ab === this.bc || this.ac === this.bc);
}
}
console.log(`Периметр треугольника: ${triangle.perimeter}`,
 `Площадь треугольника: ${triangle.area}`,
 `Является ли треугольник равнобедренным? ${triangle.isIsosceles() ? "Да" : "Нет"}`);

let triangleClone1 = {};
for (let key in triangle) {
triangleClone1[key] = triangle[key];
}
let triangleClone2 = Object.assign({}, triangle);

console.log(triangleClone1);
console.log(triangleClone2);
}