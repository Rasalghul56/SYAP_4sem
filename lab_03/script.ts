
//Задание 1: Симулятор "Службы доставки"

interface Order {
    item: string;
    price: number;
    accountBalance: number;
}

function checkStock(item: string): Promise<string> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const availableItems = ["фа", "суши", "фыр-фыр-фыр", "паста"];
            if (availableItems.includes(item.toLowerCase())) {
                resolve(`Товар "${item}" есть в наличии`);
            } else {
                reject(`Товара "${item}" нет на складе`);
            }
        }, 1000);
    });
}

function processPayment(order: Order): Promise<Order> {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (order.accountBalance >= 500) {
                console.log(`Оплачено: ${order.price} руб.`);
                resolve(order);
            } else {
                reject(`Недостаточно средств. Баланс: ${order.accountBalance} руб., нужно: 777 руб.`);
            }
        }, 2000);
    });
}

function deliverOrder(order: Order): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Ваш заказ "${order.item}" доставлен! Приятного аппетита!`);
        }, 1500);
    });
}

// Запуск цепочки промисов
function makeOrder(item: string, accountBalance: number): void {
    const order: Order = {
        item: item,
        price: 500,
        accountBalance: accountBalance
    };

    checkStock(item)
        .then((stockResult) => {
            console.log(stockResult);
            return processPayment(order);
        })
        .then((paidOrder) => {
            return deliverOrder(paidOrder);
        })
        .then((deliveryResult) => {
            console.log(deliveryResult);
        })
        .catch((error) => {
            console.error("Ошибка:", error);
        })
        .finally(() => {
            console.log("Спасибо за заказ, приходите еще!");
        });
}

// Тестирование
makeOrder("пицца", 1000);

// ==================== Задание 2: Гонка запросов ====================

function fetchFast(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("fetchFast (500ms)");
        }, 500);
    });
}

function fetchSlow(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("fetchSlow (2000ms)");
        }, 2000);
    });
}

Promise.race([fetchFast(), fetchSlow()])
    .then((result) => {
        console.log("Победитель гонки:", result);
    });


// ==================== Задание 3

const promises = [
    Promise.resolve("Успех 1"),
    Promise.reject("Ошибка 1"),
    Promise.resolve("Успех 2"),
    Promise.reject("Ошибка 2"),
    Promise.resolve("Успех 3")
];

Promise.allSettled(promises)
    .then((results) => {
        const successfulResults = results
            .filter((result) => result.status === "fulfilled")
            .map((result) => (result as PromiseFulfilledResult<string>).value);
        
        console.log("Только успешные операции:", successfulResults);
    });



// ==================== Задание 4: Логическая задача "Микрозадачи" ====================

console.log("Начало");

setTimeout(() => console.log("Таймаут"), 0);

Promise.resolve()
    .then(() => console.log("Промис 1"))
    .then(() => console.log("Промис 2"));

console.log("Конец");



// ==================== Задание 5: Рефакторинг на Async/Await ====================

async function getData(): Promise<void> {
    try {
        const response = await fetch("https");
        
        if (!response.ok) {
            throw new Error(`HTTP ошибка! статус: ${response.status}`);
        }
        
        const data = await response.json();
        console.log("Полученные данные:", data);
    } catch (err) {
        console.error("Ошибка при загрузке данных:", err);
    }
}


//Задание 6: 

async function limitRequests<T>(
    tasks: (() => Promise<T>)[],
    limit: number
): Promise<T[]> {
    const results: T[] = [];
    const executing: Promise<void>[] = [];
    
    for (let i = 0; i < tasks.length; i++) {
        const task = tasks[i];
        const index = i;
        
        const promise = task().then((result) => {
            results[index] = result;
        });
        
        results.push(null as T);
        
        if (limit <= tasks.length) {
            const e: Promise<void> = promise.then(() => {
                const execIndex = executing.indexOf(e);
                if (execIndex !== -1) executing.splice(execIndex, 1);
            });
            executing.push(e);
            
            if (executing.length >= limit) {
                await Promise.race(executing);
            }
        } else {
            await promise;
        }
    }
    
    await Promise.all(executing);
    return results;
}

// Демонстрационная функция имитации загрузки картинки
function simulateImageLoad(url: string, delay: number): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(`Загружено: ${url} (за ${delay}мс)`);
        }, delay);
    });
}

// Создаем 10 задач с разными задержками
const imageUrls = Array.from({ length: 10 }, (_, i) => `image_${i + 1}.jpg`);
const tasks = imageUrls.map((url, index) => {
    const delay = Math.random() * 2000 + 500; 
    return () => simulateImageLoad(url, delay);
});

// Выполняем с ограничением 3 одновременных запроса
limitRequests(tasks, 3).then((results) => {
    console.log("\nРезультаты загрузки с ограничением (3 параллельных запроса):");
    results.forEach((result, i) => {
        console.log(`  ${imageUrls[i]}: ${result}`);
    });
});


