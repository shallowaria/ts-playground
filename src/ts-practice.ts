type MyPartial<T> = {
    [P in keyof T]?: T[P]
}

type User = {
    name: string,
    age: number,
    email: string
}

type ResultPartial = MyPartial<User>;

type MyPick<T, K extends keyof T> = {
    [P in K]: T[P]
}

type ResultPick = MyPick<User, 'name' | 'email'>

function get<T, P extends keyof T>(obj:T, key: P):T[P] {
    return obj[key]
}
const user = {
  name: "k",
  age: 18
}
const name = get(user, 'name');
const age = get(user, 'age');

interface DisCountStrategy { (amount: number): number};

interface IDiscountStrategies {
    [userType: string] : DisCountStrategy;
}

const strategies: IDiscountStrategies = {
    'VIP': (amount) => amount * 0.8,
    'SVIP': (amount) => amount * 0.7,
    'NORMAL': (amount) => amount * 0.9,
    'PLATINUM': (amount) => amount * 0.6
};

function getDiscount(userType: string, amount: number): number {
    const strategy = strategies[userType] || ((a) => a);
    return strategy(amount);
}