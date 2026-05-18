// ЗАДАНИЕ 1
var ProductCategory;
(function (ProductCategory) {
    ProductCategory["Electronics"] = "\u042D\u043B\u0435\u043A\u0442\u0440\u043E\u043D\u0438\u043A\u0430";
    ProductCategory["Clothing"] = "\u041E\u0434\u0435\u0436\u0434\u0430";
    ProductCategory["Books"] = "\u041A\u043D\u0438\u0433\u0438";
    ProductCategory["Sports"] = "\u0421\u043F\u043E\u0440\u0442";
    ProductCategory["Home"] = "\u0414\u043E\u043C \u0438 \u0441\u0430\u0434";
})(ProductCategory || (ProductCategory = {}));
var Product = /** @class */ (function () {
    function Product(id, name, price, category, description) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.description = description;
    }
    Product.prototype.getInfo = function () {
        var info = "ID: ".concat(this.id, ", \u041D\u0430\u0437\u0432\u0430\u043D\u0438\u0435: ").concat(this.name, ", \u0426\u0435\u043D\u0430: ").concat(this.price, ", \u041A\u0430\u0442\u0435\u0433\u043E\u0440\u0438\u044F: ").concat(this.category);
        if (this.description) {
            info += ", \u041E\u043F\u0438\u0441\u0430\u043D\u0438\u0435: ".concat(this.description);
        }
        return info;
    };
    return Product;
}());
// ЗАДАНИЕ 2
var Catalog = /** @class */ (function () {
    function Catalog() {
        this.products = [];
    }
    Catalog.prototype.addProduct = function (product) {
        this.products.push(product);
    };
    Catalog.prototype.removeProduct = function (id) {
        var index = this.products.findIndex(function (p) { return p.id === id; });
        if (index !== -1) {
            this.products.splice(index, 1);
        }
    };
    Catalog.prototype.getProductById = function (id) {
        return this.products.find(function (p) { return p.id === id; });
    };
    Catalog.prototype.getAllProducts = function () {
        return this.products;
    };
    Catalog.prototype.getProductsByCategory = function (category) {
        return this.products.filter(function (p) { return p.category === category; });
    };
    return Catalog;
}());
// ЗАДАНИЕ 3
var Order = /** @class */ (function () {
    function Order(id, products) {
        this.id = id;
        this.products = products;
        this.totalPrice = this.calculateTotalPrice();
    }
    Order.prototype.calculateTotalPrice = function () {
        var sum = 0;
        for (var i = 0; i < this.products.length; i++) {
            sum += this.products[i].price;
        }
        return sum;
    };
    Order.prototype.getOrderInfo = function () {
        return "\u0417\u0430\u043A\u0430\u0437 #".concat(this.id, ", \u0422\u043E\u0432\u0430\u0440\u043E\u0432: ").concat(this.products.length, ", \u041E\u0431\u0449\u0430\u044F \u0441\u0442\u043E\u0438\u043C\u043E\u0441\u0442\u044C: ").concat(this.totalPrice);
    };
    return Order;
}());
// ЗАДАНИЕ 4. Класс Customer
var Customer = /** @class */ (function () {
    function Customer(id, name, email) {
        this.id = id;
        this.name = name;
        this.email = email;
    }
    Customer.prototype.getCustomerInfo = function () {
        return "\u041F\u043E\u043A\u0443\u043F\u0430\u0442\u0435\u043B\u044C ID: ".concat(this.id, ", \u0418\u043C\u044F: ").concat(this.name, ", Email: ").concat(this.email);
    };
    return Customer;
}());
// ЗАДАНИЕ 5
var OrderManager = /** @class */ (function () {
    function OrderManager() {
        this.orders = [];
    }
    OrderManager.prototype.createOrder = function (customer, products) {
        var orderId = this.orders.length + 1;
        var newOrder = new Order(orderId, products);
        this.orders.push(newOrder);
        return newOrder;
    };
    OrderManager.prototype.getOrderById = function (id) {
        return this.orders.find(function (order) { return order.id === id; });
    };
    OrderManager.prototype.getAllOrders = function () {
        return this.orders;
    };
    OrderManager.prototype.getOrdersByCustomer = function (customerId) {
        return this.orders;
    };
    return OrderManager;
}());
