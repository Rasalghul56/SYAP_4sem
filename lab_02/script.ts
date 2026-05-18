// ЗАДАНИЕ 1

enum ProductCategory {
    Electronics = "Электроника",
    Clothing = "Одежда",
    Books = "Книги",
    Sports = "Спорт",
    Home = "Дом милый дом"
}

class Product {
    public id: number;
    public name: string;
    public price: number;
    public description?: string;
    public category: ProductCategory;

    constructor(id: number, name: string, price: number, category: ProductCategory, description?: string) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.category = category;
        this.description = description;
    }

    public getInfo(): string {
        let info = `ID: ${this.id}, Название: ${this.name}, Цена: ${this.price}, Категория: ${this.category}`;
        if (this.description) {
            info += `, Описание: ${this.description}`;
        }
        return info;
    }
}


type ProductPartial = Partial<Product>;
type ProductWithoutId = Omit<Product, 'id'>;

// ЗАДАНИЕ 2

class Catalog {
    private products: Product[];

    constructor() {
        this.products = [];
    }

    public addProduct(product: Product): void {
        this.products.push(product);
    }

    public removeProduct(id: number): void {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            this.products.splice(index, 1);
        }
    }

    public getProductById(id: number): Product | undefined {
        return this.products.find(p => p.id === id);
    }

    public getAllProducts(): Product[] {
        return this.products;
    }

    public getProductsByCategory(category: ProductCategory): Product[] {
        return this.products.filter(p => p.category === category);
    }
}

// ЗАДАНИЕ 3

class Order<T extends Product> {
    public id: number;
    public products: T[];
    public totalPrice: number;

    constructor(id: number, products: T[]) {
        this.id = id;
        this.products = products;
        this.totalPrice = this.calculateTotalPrice();
    }

    public calculateTotalPrice(): number {
        let sum = 0;
        for (let i = 0; i < this.products.length; i++) {
            sum += this.products[i].price;
        }
        return sum;
    }

    public getOrderInfo(): string {
        return `Заказ #${this.id}, Товаров: ${this.products.length}, Общая стоимость: ${this.totalPrice}`;
    }
}

type OrderSummary = Pick<Order<Product>, 'id' | 'totalPrice'>;

// ЗАДАНИЕ 4

class Customer {
    public id: number;
    public name: string;
    public email: string;

    constructor(id: number, name: string, email: string) {
        this.id = id;
        this.name = name;
        this.email = email;
    }

    public getCustomerInfo(): string {
        return `Покупатель ID: ${this.id}, Имя: ${this.name}, Email: ${this.email}`;
    }
}


// ЗАДАНИЕ 5

class OrderManager {
    private orders: Array<Order<Product>>;

    constructor() {
        this.orders = [];
    }

    public createOrder(customer: Customer, products: Product[]): Order<Product> {
        const orderId = this.orders.length + 1;
        const newOrder = new Order(orderId, products);
        this.orders.push(newOrder);
        return newOrder;
    }

    public getOrderById(id: number): Order<Product> | undefined {
        return this.orders.find(order => order.id === id);
    }

    public getAllOrders(): Array<Order<Product>> {
        return this.orders;
    }

    public getOrdersByCustomer(customerId: number): Array<Order<Product>> {
        return this.orders;
    }
}