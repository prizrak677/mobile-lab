class Record {
    constructor(name) {
        this.name = name
    }

    getPath() {
        if (this.parent) {
            return this.parent.getPath() + '/' + this.name
        }
        return '/' + this.name
    }
}

class Folder extends Record {
    constructor(name) {
        super(name)
        this.records = []
    }

    add(record) {
        this.records.push(record)
        record.parent = this
    }

    list() {
        for (let record of this.records) {
            console.log(record.name + (record instanceof Link ? ' (Ярлык)' : ''))
        }
    }
}

class File extends Record {
    constructor(name, size) {
        super(name)
        this.size = size
    }
}

class Link extends Record {
    constructor(record) {
        super(record.name + ' (Ярлык)')
        this.target = record
    }
}

let rootFolder = new Folder('Корневая папка')
let folder1 = new Folder('Вложенная папка')
let folder2 = new Folder('Ещё вложенная папка')
let file = new File('Тима Белорусских: Одуванчик.mp3', 20971520)
let link = new Link(folder2)

rootFolder.add(folder1)
rootFolder.add(folder2)
folder1.add(file)
folder1.add(link)

folder1.list()
console.log(file.getPath())
