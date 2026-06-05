class EnergySource {
  constructor(dayEnergy, nightEnergy) {
  this.dayEnergy= dayEnergy;
  this.nightEnergy = nightEnergy;
}
}
class EnergyStation extends EnergySource {
  constructor(power) {
  if (power >= 200 && power <= 1000)
    super(power, power);
  else
    throw 'Электростанция - мощность 200-1000 МВатт и днём и ночью';
}
}
class SolarPanel extends EnergySource{
  constructor(power) {
  if (power >= 10 && power <= 50)
    super(power, 0);
  else
    throw 'Солнечная панель - мощность 10-50 МВатт и днём и 0 ночью';
}
}
class EnergyConsumer {
  constructor(dayConsumption, nightConsumption) {
  this.dayConsumption = dayConsumption;
  this.nightConsumption = nightConsumption;
}
}
class Fabric extends EnergyConsumer {
    constructor(dayConsumption, nightConsumption) {
        if (dayConsumption >= 300 && dayConsumption <=1500 &&
        nightConsumption >= 600 && nightConsumption <=2000){
            super(dayConsumption, nightConsumption)}
        else
        throw 'Завод - потребление от 300 до 1500Мватт днем и от 600 до 2000Мватт ночью'
    }
}
class Dom extends EnergyConsumer{
    constructor(dayConsumption, nightConsumption){
        if (dayConsumption >= 4 && dayConsumption <=400 &&
        nightConsumption >= 1 && nightConsumption <= 100){
            super(dayConsumption, nightConsumption)}
        else
        throw 'Жилые дома - потребление от 4 до 400Мватт днем и от 1 до 100Мватт ночью'
        
    }
}
class ElectricGrid{
    constructor(){
        this.consumers = []
        this.sources = []
    }
        addEnergyConsumer(consumer) {
  if (consumer instanceof EnergyConsumer) {
    this.consumers.push(consumer)}
  else
    throw 'Не является потребителем';
        }
        addEnergySource(source) {
  if (source instanceof EnergySource) {
    this.sources.push(source)}
 else
    throw 'Не является источником';
        }
        getDayPower() {
  let consumption = this.consumers.reduce((accumulator, number) => accumulator + number.dayConsumption, 0);
  let power = this.sources.reduce((accumulator, number) => accumulator + number.dayEnergy, 0); 
  return power - consumption;
        }
        getNightPower() {
  let consumption = this.consumers.reduce((accumulator, number) => accumulator + number.nightConsumption, 0);
  let power = this.sources.reduce((accumulator, number) => accumulator + number.nightEnergy, 0); 
  return power - consumption;
    }
}

let myGrid = new ElectricGrid();

let Choice = prompt("Выберите источник энергии:\n1 - Электростанция\n2 - Солнечная панель");

  if (Choice === "1") {
    let power = Number(prompt("Мощность электростанции (200-1000 МВатт):"));
    myGrid.addEnergySource(new EnergyStation(power));}
   else if (Choice === "2") {
    let power = Number(prompt("Мощность солнечной панели (10-50 МВатт):"));
    myGrid.addEnergySource(new SolarPanel(power));} 
  else {
    throw "Неверный выбор источника";
  }

  let consumerChoice = prompt("Выберите потребителя:\n1 - Завод\n2 - Жилые дома");

  let consumeDay, consumeNight;
  
  if (consumerChoice === "1") {
    consumeDay = Number(prompt("Потребление завода днём (300-1500 МВатт):"));
    consumeNight = Number(prompt("Потребление завода ночью (600-2000 МВатт):"));
    myGrid.addEnergyConsumer(new Fabric(consumeDay, consumeNight));}
   else if (consumerChoice === "2") {
    consumeDay = Number(prompt("Потребление жилых домов днём (4-400 МВатт):"));
    consumeNight = Number(prompt("Потребление жилых домов ночью (1-100 МВатт):"));
    myGrid.addEnergyConsumer(new Dom(consumeDay, consumeNight));}
   else {
    throw "Неверный выбор потребителя";
  }

  let dayBalance = myGrid.getDayPower();
  let nightBalance = myGrid.getNightPower();

  let result = "";
  if (dayBalance >= 0) {
    result += `Днём можно продать ${dayBalance} МВатт\n`;}
   else {
    result += `Днём нужно докупить ${Math.abs(dayBalance)} МВатт\n`;
  }

  if (nightBalance >= 0) {
    result += `Ночью можно продать ${nightBalance} МВатт`;}
   else {
    result += `Ночью нужно докупить ${Math.abs(nightBalance)} МВатт`;
  }
  alert(result);


































---------------------------------------------------



























class EnergySource {
    constructor(dayEnergy, nightEnergy) {
        this.dayEnergy = dayEnergy;
        this.nightEnergy = nightEnergy;
    }
}

class EnergyStation extends EnergySource {
    constructor(power) {
        if (power >= 200 && power <= 1000) {
            super(power, power);
        } else {
            throw 'Электростанция - мощность 200-1000 МВатт и днём и ночью';
        }
    }
}

class EnergyConsumer {
    constructor(dayConsumption, nightConsumption) {
        this.dayConsumption = dayConsumption;
        this.nightConsumption = nightConsumption;
    }
}

class Fabric extends EnergyConsumer {
    constructor(dayConsumption, nightConsumption) {
        if (dayConsumption >= 300 && dayConsumption <= 1500 && nightConsumption >= 600 && nightConsumption <= 2000) {
            super(dayConsumption, nightConsumption);
        } else {
            throw "некорректно!";
        }
    }
}

class Dom extends EnergyConsumer {
    constructor(dayConsumption, nightConsumption) {
        if (dayConsumption >= 4 && dayConsumption <= 400 && nightConsumption >= 1 && nightConsumption <= 100) {
            super(dayConsumption, nightConsumption);
        } else {
            throw "некорректно!";
        }
    }
}

class Electric {
    constructor() {
        this.consumers = [];
        this.sources = []; // исправлено: было "sourses"
    }

    addEnergyConsumer(consumer) { // метод теперь внутри класса
        if (consumer instanceof EnergyConsumer) {
            this.consumers.push(consumer);
        } else {
            throw 'не является потребителем';
        }
    }

    addEnergySource(source) { // метод теперь внутри класса
        if (source instanceof EnergySource && !(source instanceof EnergyConsumer)) {
            this.sources.push(source);
        } else {
            throw "объект не является источником электроэнергии";
        }
    }

    getDayPower() { // метод теперь внутри класса
        let consumption = this.consumers.reduce((accumulator, number) => accumulator + number.dayConsumption, 0);
        let power = this.sources.reduce((accumulator, number) => accumulator + number.dayEnergy, 0); // исправлено: было "dayPower"
        return power - consumption;
    }

    getNightPower() { // метод теперь внутри класса
        const totalConsumption = this.consumers.reduce((sum, c) => sum + c.nightConsumption, 0);
        const totalPower = this.sources.reduce((sum, s) => sum + s.nightEnergy, 0);
        return totalPower - totalConsumption;
    }
}

// Использование:
let Grid = new Electric();
Grid.addEnergyConsumer(new Fabric(500, 1000)); // исправлено: было "getConsumer"
Grid.addEnergySource(new EnergyStation(1000)); // исправлено: было "getEnergySource"

let totalPower = Grid.getDayPower();
if (totalPower > 0) {
    console.log('Днём можно продать ' + totalPower + ' МВатт');
} else {
    console.log('Днём нужно докупить ' + Math.abs(totalPower) + ' МВатт'); // исправлено: добавил Math.abs()
}