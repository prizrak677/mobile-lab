class Hamburger {
    static get BIG() {
        return { name: "большой гамбургер", cost: 50, kkal: 180, type: "hamType" }
    }
    static get SMALL() {
        return { name: "маленький гамбургер", cost: 30, kkal: 100, type: "hamType" }
    }
    static get CHEESE() {
        return { name: "Сыр", cost: 30, kkal: 70, type: "fillingType", maxCount: 2 }
    }
    static get PATTY() {
        return { name: "Котлета", cost: 90, kkal: 200, type: "fillingType", maxCount: 2 }
    }
    static get SALAD() {
        return { name: "Салат", cost: 50, kkal: 20, type: "fillingType", maxCount: 3 }
    }
    static get POTATO() {
        return { name: "Картошка", cost: 80, kkal: 130, type: "fillingType", maxCount: 2 }
    }
    static get MAYO() {
        return { name: "Майонез", cost: 20, kkal: 80, type: "fillingType", maxCount: 1 }
    }

    constructor(hamType) {
        if (hamType.type === "hamType") {
            this.hamType = hamType
        } else {
            throw new Error("Передан не тип гамбургера")
        }
        this.filling = []
    }

    addFilling(filling) {
        if (filling.type !== "fillingType") {
            alert("Передан не тип начинки")
            return
        }
        const currentCount = this.filling.filter(item => item.name === filling.name).length

        if (currentCount >= filling.maxCount) {
            alert(`Нельзя добавить больше ${filling.maxCount} порций: ${filling.name}`)
            return
        }

        this.filling.push(filling)
    }

    removeFilling(filling) {
        const fillingIndex = this.filling.findIndex(item => item.name === filling.name)
        if (fillingIndex !== -1) {
            this.filling.splice(fillingIndex, 1)
            alert(`Удалена начинка: ${filling.name}`)
        } else {
            alert(`Начинка ${filling.name} не найдена.`)
        }
    }

    calculateCost() {
        const reducer = (accumulator, item) => {
            let cost = item.cost
            if (this.hamType.name === "маленький гамбургер") {
                cost = cost * 0.7
            }
            return accumulator + cost
        };

        let result = this.hamType.cost
        return result + this.filling.reduce(reducer, 0)
    }

    calculateCalories() {
        const reducer = (accumulator, item) => {
            let kkal = item.kkal
            if (this.hamType.name === "маленький гамбургер") {
                kkal = kkal * 0.7
            }
            return accumulator + kkal
        };

        let result = this.hamType.kkal
        return result + this.filling.reduce(reducer, 0)
    }

    getKalorii() {
        return this.calculateCalories()
    }

    getSum() {
        return this.calculateCost()
    }

    showFillings() {
        if (this.filling.length === 0) {
            return "Нет добавленных начинок."
        }
        return this.filling.map((item, i) => `${i + 1}. ${item.name}`).join("\n")
    }
}

(function() {
    let selectedHamType
    const hamTypeChoice = prompt(`Выберите тип гамбургера:\n1 - Большой\n2 - Маленький`)

    if (hamTypeChoice === "1") {
        selectedHamType = Hamburger.BIG
    } else if (hamTypeChoice === "2") {
        selectedHamType = Hamburger.SMALL
    } else {
        alert("Некорректный выбор типа гамбургера. Завершение.")
        return
    }

    const myHamburger = new Hamburger(selectedHamType)

    let continueEditing = true

    while (continueEditing) {
        const action = prompt(
            `Выберите действие:\n` +
            `1 - Добавить начинку\n` +
            `2 - Удалить начинку\n` +
            `0 - Завершить`
        )

        switch (action) {
            case "1": {
                const fillingChoice = prompt(`Выберите начинку для добавления:\n` +
                    `1 - Сыр\n` +
                    `2 - Котлета\n` +
                    `3 - Салат\n` +
                    `4 - Картошка\n` +
                    `5 - Майонез\n`)

                switch (fillingChoice) {
                    case "1": myHamburger.addFilling(Hamburger.CHEESE)
                     break
                    case "2": myHamburger.addFilling(Hamburger.PATTY)
                     break
                    case "3": myHamburger.addFilling(Hamburger.SALAD)
                     break
                    case "4": myHamburger.addFilling(Hamburger.POTATO)
                     break
                    case "5": myHamburger.addFilling(Hamburger.MAYO)
                    break
                    default: alert("Некорректный выбор начинки.")
                }
                break
            }
            case "2": {
                if (myHamburger.filling.length === 0) {
                    alert("У вас нет добавленных начинок для удаления.")
                    break
                }
                const fillingsList = myHamburger.showFillings()
                const removeChoice = prompt(`Выберите начинку для удаления:\n${fillingsList}`)

                const index = parseInt(removeChoice) - 1
                if (!isNaN(index) && index >= 0 && index < myHamburger.filling.length) {
                    const fillingToRemove = myHamburger.filling[index]
                    myHamburger.removeFilling(fillingToRemove)
                } else {
                    alert("Некорректный выбор.")
                }
                break
            }
            case "0":
                continueEditing = false
                break
            default:
                alert("Некорректный выбор. Попробуйте снова.")
        }
    }
    alert(`Калорийность вашего гамбургера: ${myHamburger.getKalorii()} ккал`)
    alert(`Стоимость вашего гамбургера: ${myHamburger.getSum()} руб`)

    console.log('Калорийность моего гамбургера: ' + myHamburger.getKalorii())
    console.log('Стоимость моего гамбургера: ' + myHamburger.getSum())
})();
