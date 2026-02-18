const userName = "ВИТУЛЯ";
console.log("=== Работа с переменной ===");
console.log(`Имя пользователя: ${userName}`);

const num1 = 12;
const num2 = 8;
const sum = num1 + num2;

console.log("\n=== Работа с числами ===");
console.log(`Первое число: ${num1}`);
console.log(`Второе число: ${num2}`);
console.log(`Сумма: ${sum}`);

function greet(name) {
    console.log(`Привет, ${name}!`);
}

console.log("\n=== Функция приветствия ===");
greet("Виталий");

function square(number) {
    return number ** 2;
}

const squareResult = square(6);

console.log("\n=== Функция квадрат числа ===");
console.log(`Квадрат числа 6 равен ${squareResult}`);

console.log("\n=== Мини-калькулятор ===");

const input1 = Number(prompt("Введите первое число:"));
const input2 = Number(prompt("Введите второе число:"));

if (!isNaN(input1) && !isNaN(input2)) {
    const calculatorSum = input1 + input2;
    console.log(`Результат сложения: ${calculatorSum}`);
} else {
    console.log("Ошибка: введены нечисловые значения!");
}

