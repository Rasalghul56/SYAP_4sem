//Задание 1: Симулятор "Службы доставки"
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __generator = (this && this.__generator) || function (thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g = Object.create((typeof Iterator === "function" ? Iterator : Object).prototype);
    return g.next = verb(0), g["throw"] = verb(1), g["return"] = verb(2), typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (g && (g = 0, op[0] && (_ = 0)), _) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
};
function checkStock(item) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            var availableItems = ["пицца", "суши", "бургер", "паста"];
            if (availableItems.includes(item.toLowerCase())) {
                resolve("\u0422\u043E\u0432\u0430\u0440 \"".concat(item, "\" \u0435\u0441\u0442\u044C \u0432 \u043D\u0430\u043B\u0438\u0447\u0438\u0438"));
            }
            else {
                reject("\u0422\u043E\u0432\u0430\u0440\u0430 \"".concat(item, "\" \u043D\u0435\u0442 \u043D\u0430 \u0441\u043A\u043B\u0430\u0434\u0435"));
            }
        }, 1000);
    });
}
function processPayment(order) {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            if (order.accountBalance >= 500) {
                console.log("\u041E\u043F\u043B\u0430\u0447\u0435\u043D\u043E: ".concat(order.price, " \u0440\u0443\u0431."));
                resolve(order);
            }
            else {
                reject("\u041D\u0435\u0434\u043E\u0441\u0442\u0430\u0442\u043E\u0447\u043D\u043E \u0441\u0440\u0435\u0434\u0441\u0442\u0432. \u0411\u0430\u043B\u0430\u043D\u0441: ".concat(order.accountBalance, " \u0440\u0443\u0431., \u043D\u0443\u0436\u043D\u043E: 500 \u0440\u0443\u0431."));
            }
        }, 2000);
    });
}
function deliverOrder(order) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("\u0412\u0430\u0448 \u0437\u0430\u043A\u0430\u0437 \"".concat(order.item, "\" \u0434\u043E\u0441\u0442\u0430\u0432\u043B\u0435\u043D! \u041F\u0440\u0438\u044F\u0442\u043D\u043E\u0433\u043E \u0430\u043F\u043F\u0435\u0442\u0438\u0442\u0430!"));
        }, 1500);
    });
}
// Запуск цепочки промисов
function makeOrder(item, accountBalance) {
    var order = {
        item: item,
        price: 500,
        accountBalance: accountBalance
    };
    checkStock(item)
        .then(function (stockResult) {
        console.log(stockResult);
        return processPayment(order);
    })
        .then(function (paidOrder) {
        return deliverOrder(paidOrder);
    })
        .then(function (deliveryResult) {
        console.log(deliveryResult);
    })
        .catch(function (error) {
        console.error("Ошибка:", error);
    })
        .finally(function () {
        console.log("Спасибо за заказ, приходите еще!");
    });
}
// Тестирование
makeOrder("пицца", 1000);
// makeOrder("пицца", 400);  // для теста ошибки оплаты
// makeOrder("лапша", 1000);  // для теста отсутствия товара
// ==================== Задание 2: Гонка запросов ====================
console.log("\n========== Задание 2 ==========");
function fetchFast() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("fetchFast (500ms)");
        }, 500);
    });
}
function fetchSlow() {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("fetchSlow (2000ms)");
        }, 2000);
    });
}
Promise.race([fetchFast(), fetchSlow()])
    .then(function (result) {
    console.log("Победитель гонки:", result);
});
/**
 * Вопрос: В каких реальных ситуациях в вебе нам может понадобиться Promise.race?
 *
 * Ответ:
 * 1. Установка таймаута для запроса - если запрос занимает больше N секунд,
 *    мы можем отменить его или показать сообщение об ошибке.
 * 2. Получение данных из нескольких источников (CDN) - берем самый быстрый ответ.
 * 3. Параллельная загрузка конкурирующих ресурсов.
 *
 * Пример реализации таймаута:
 * Promise.race([
 *   fetch('/api/data'),
 *   new Promise((_, reject) => setTimeout(() => reject('Timeout'), 5000))
 * ]);
 */
// ==================== Задание 3: "Умный" агрегатор ====================
console.log("\n========== Задание 3 ==========");
var promises = [
    Promise.resolve("Успех 1"),
    Promise.reject("Ошибка 1"),
    Promise.resolve("Успех 2"),
    Promise.reject("Ошибка 2"),
    Promise.resolve("Успех 3")
];
Promise.allSettled(promises)
    .then(function (results) {
    var successfulResults = results
        .filter(function (result) { return result.status === "fulfilled"; })
        .map(function (result) { return result.value; });
    console.log("Только успешные операции:", successfulResults);
});
/**
 * Почему в данном случае allSettled лучше, чем all?
 *
 * Ответ:
 * Promise.all() при первом же reject прерывает выполнение и возвращает ошибку,
 * не дожидаясь остальных промисов. Мы бы не получили результаты успешных операций.
 *
 * Promise.allSettled() ждет завершения ВСЕХ промисов и возвращает массив с
 * информацией о статусе каждого. Это позволяет:
 * - Получить все успешные результаты
 * - Обработать ошибки отдельных операций без потери данных
 * - Использовать частично успешные результаты
 */
// ==================== Задание 4: Логическая задача "Микрозадачи" ====================
console.log("\n========== Задание 4 ==========");
console.log("Начало");
setTimeout(function () { return console.log("Таймаут"); }, 0);
Promise.resolve()
    .then(function () { return console.log("Промис 1"); })
    .then(function () { return console.log("Промис 2"); });
console.log("Конец");
/**
 * Вывод в консоль:
 * Начало
 * Конец
 * Промис 1
 * Промис 2
 * Таймаут
 *
 * Объяснение:
 * 1. Синхронный код выполняется первым: console.log('Начало') и console.log('Конец')
 * 2. setTimeout помещается в очередь макрозадач (Macrotask Queue)
 * 3. Promise.resolve().then() помещает колбэк в очередь микрозадач (Microtask Queue)
 * 4. После выполнения синхронного кода, движок JS обрабатывает ВСЕ микрозадачи
 * 5. Затем берется одна макрозадача из очереди
 *
 * Приоритет: Синхронный код > Микрозадачи (Promises, queueMicrotask) > Макрозадачи (setTimeout, setInterval, I/O)
 */
// ==================== Задание 5: Рефакторинг на Async/Await ====================
console.log("\n========== Задание 5 ==========");
// Оригинальный код на .then()
/*
function getData() {
    fetch('https://api.example.com/data')
        .then(res => res.json())
        .then(data => console.log(data))
        .catch(err => console.error("Ошибка:", err));
}
*/
// Рефакторинг на async/await
function getData() {
    return __awaiter(this, void 0, void 0, function () {
        var response, data, err_1;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    _a.trys.push([0, 3, , 4]);
                    return [4 /*yield*/, fetch("https://api.e5xample.com/data")];
                case 1:
                    response = _a.sent();
                    if (!response.ok) {
                        throw new Error("HTTP \u043E\u0448\u0438\u0431\u043A\u0430! \u0441\u0442\u0430\u0442\u0443\u0441: ".concat(response.status));
                    }
                    return [4 /*yield*/, response.json()];
                case 2:
                    data = _a.sent();
                    console.log("Полученные данные:", data);
                    return [3 /*break*/, 4];
                case 3:
                    err_1 = _a.sent();
                    console.error("Ошибка при загрузке данных:", err_1);
                    return [3 /*break*/, 4];
                case 4: return [2 /*return*/];
            }
        });
    });
}
// Демонстрация работы (закомментировано, т.к. api.example.com не существует)
// getData();
//Задание 6: Параллельный запуск с ограничением 
console.log("\n========== Задание 6 ==========");
/**
 * Функция для выполнения асинхронных задач с ограничением количества одновременных запросов
 * @param urls - массив URL для загрузки
 * @param limit - максимальное количество одновременных запросов
 * @returns Promise с массивом результатов
 */
function limitRequests(tasks, limit) {
    return __awaiter(this, void 0, void 0, function () {
        var results, executing, _loop_1, i;
        return __generator(this, function (_a) {
            switch (_a.label) {
                case 0:
                    results = [];
                    executing = [];
                    _loop_1 = function (i) {
                        var task, index, promise, e_1;
                        return __generator(this, function (_b) {
                            switch (_b.label) {
                                case 0:
                                    task = tasks[i];
                                    index = i;
                                    promise = task().then(function (result) {
                                        results[index] = result;
                                    });
                                    results.push(null);
                                    if (!(limit <= tasks.length)) return [3 /*break*/, 3];
                                    e_1 = promise.then(function () {
                                        var execIndex = executing.indexOf(e_1);
                                        if (execIndex !== -1)
                                            executing.splice(execIndex, 1);
                                    });
                                    executing.push(e_1);
                                    if (!(executing.length >= limit)) return [3 /*break*/, 2];
                                    return [4 /*yield*/, Promise.race(executing)];
                                case 1:
                                    _b.sent();
                                    _b.label = 2;
                                case 2: return [3 /*break*/, 5];
                                case 3: return [4 /*yield*/, promise];
                                case 4:
                                    _b.sent();
                                    _b.label = 5;
                                case 5: return [2 /*return*/];
                            }
                        });
                    };
                    i = 0;
                    _a.label = 1;
                case 1:
                    if (!(i < tasks.length)) return [3 /*break*/, 4];
                    return [5 /*yield**/, _loop_1(i)];
                case 2:
                    _a.sent();
                    _a.label = 3;
                case 3:
                    i++;
                    return [3 /*break*/, 1];
                case 4: return [4 /*yield*/, Promise.all(executing)];
                case 5:
                    _a.sent();
                    return [2 /*return*/, results];
            }
        });
    });
}
// Демонстрационная функция имитации загрузки картинки
function simulateImageLoad(url, delay) {
    return new Promise(function (resolve) {
        setTimeout(function () {
            resolve("\u0417\u0430\u0433\u0440\u0443\u0436\u0435\u043D\u043E: ".concat(url, " (\u0437\u0430 ").concat(delay, "\u043C\u0441)"));
        }, delay);
    });
}
// Создаем 10 задач с разными задержками
var imageUrls = Array.from({ length: 10 }, function (_, i) { return "image_".concat(i + 1, ".jpg"); });
var tasks = imageUrls.map(function (url, index) {
    var delay = Math.random() * 2000 + 500; // случайная задержка 500-2500мс
    return function () { return simulateImageLoad(url, delay); };
});
// Выполняем с ограничением 3 одновременных запроса
limitRequests(tasks, 3).then(function (results) {
    console.log("\nРезультаты загрузки с ограничением (3 параллельных запроса):");
    results.forEach(function (result, i) {
        console.log("  ".concat(imageUrls[i], ": ").concat(result));
    });
});
